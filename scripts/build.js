// GymSuite 組裝腳本：由 npm run build 執行（npm run deploy 會先自動跑它）。
// 1. apps/ 底下每個子 App：相依套件有變才 npm ci，再用 GymSuite 子路徑 build
// 2. shell/ 複製到 dist/，子 App 的 build/ 複製到 dist/<id>/
// 3. 產生 dist/sw.js 的預先快取清單與內容雜湊版本
// 只用 Node 內建模組，Windows／macOS 都能跑。

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { execSync } = require("child_process");

const BASE = "/gymsuite"; // GitHub Pages 子路徑（＝repo 名稱）
const APPS = ["gymreco", "gymstats"]; // 對應 apps/<id>，也是 dist/<id>

const ROOT = path.join(__dirname, "..");
const SHELL = path.join(ROOT, "shell");
const DIST = path.join(ROOT, "dist");

function fail(msg) {
  console.error(`[suite] ${msg}`);
  process.exit(1);
}

function run(cmd, cwd, env = {}) {
  console.log(`\n[suite] (${path.relative(ROOT, cwd) || "."}) ${cmd}`);
  try {
    execSync(cmd, { cwd, stdio: "inherit", env: { ...process.env, ...env } });
  } catch {
    fail(`指令失敗：${cmd}`);
  }
}

const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const full = path.join(dir, d.name);
    return d.isDirectory() ? walk(full) : [full];
  });
}

const rel = (base, f) => path.relative(base, f).split(path.sep).join("/");

// 相依套件：package-lock.json 內容沒變就不重裝（記錄在 node_modules/.gymsuite-lock）
function ensureDeps(dir, id) {
  const lock = path.join(dir, "package-lock.json");
  const nm = path.join(dir, "node_modules");
  if (!fs.existsSync(lock)) {
    if (!fs.existsSync(nm)) run("npm install", dir);
    return;
  }
  const want = sha(fs.readFileSync(lock));
  const stamp = path.join(nm, ".gymsuite-lock");
  const have = fs.existsSync(stamp) ? fs.readFileSync(stamp, "utf8") : "";
  if (have === want) {
    console.log(`[suite] ${id}：相依套件沒有變動，略過安裝`);
    return;
  }
  run("npm ci", dir);
  fs.writeFileSync(stamp, want);
}

function buildApp(id) {
  const dir = path.join(ROOT, "apps", id);
  if (!fs.existsSync(path.join(dir, "package.json"))) {
    fail(`找不到 apps/${id}/package.json，請先執行 npm run update`);
  }
  ensureDeps(dir, id);
  const out = path.join(dir, "build");
  fs.rmSync(out, { recursive: true, force: true });
  run("npm run build", dir, {
    PUBLIC_URL: `${BASE}/${id}`,
    REACT_APP_SUITE_URL: `${BASE}/`,
  });
  if (!fs.existsSync(path.join(out, "index.html"))) fail(`${id} 的 build/ 裡沒有 index.html`);
  return out;
}

// ---- 1. build 子 App ----
if (!fs.existsSync(path.join(SHELL, "index.html"))) fail("找不到 shell/index.html");
const builds = APPS.map((id) => [id, buildApp(id)]);

// ---- 2. 組裝 dist/ ----
// 隱藏檔（.DS_Store 等）不複製
const noHidden = (src) => !path.basename(src).startsWith(".");
fs.rmSync(DIST, { recursive: true, force: true });
fs.cpSync(SHELL, DIST, { recursive: true, filter: noHidden });
for (const [id, out] of builds) fs.cpSync(out, path.join(DIST, id), { recursive: true, filter: noHidden });
fs.writeFileSync(path.join(DIST, ".nojekyll"), "");

// ---- 3. 外殼 SW 的預先快取清單與版本 ----
const shellFiles = walk(SHELL)
  .map((f) => rel(SHELL, f))
  .filter((f) => f !== "sw.js" && !/(^|\/)\./.test(f))
  .sort();
const hash = crypto.createHash("sha256");
for (const f of shellFiles) {
  hash.update(f);
  hash.update(fs.readFileSync(path.join(SHELL, f)));
}
const version = hash.digest("hex").slice(0, 12);

const swPath = path.join(DIST, "sw.js");
if (!fs.existsSync(swPath)) fail("找不到 shell/sw.js");
let sw = fs.readFileSync(swPath, "utf8");
const replaceLine = (re, line) => {
  if (!re.test(sw)) fail(`sw.js 裡找不到標記行：${re}`);
  sw = sw.replace(re, line);
};
replaceLine(/^const VERSION = .*\/\/ @suite:version$/m, `const VERSION = ${JSON.stringify(version)}; // @suite:version`);
replaceLine(/^const FILES = .*\/\/ @suite:files$/m, `const FILES = ${JSON.stringify(["./", ...shellFiles])}; // @suite:files`);
fs.writeFileSync(swPath, sw);

console.log(`\n[suite] 完成：dist/（外殼版本 ${version}，外殼檔案 ${shellFiles.length} 個；子 App：${APPS.join("、")}）`);
