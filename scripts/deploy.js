// GymSuite 部署腳本：由 npm run deploy 在 build 之後執行。
// 把 dist/ 整個推成 GitHub 上的 gh-pages 分支（強制覆蓋、只保留一個 commit），
// 所以 gh-pages 永遠只有這次的成品，不會殘留舊檔案。原始碼的歷史在 main。
// 做法：在 dist/ 裡建一個臨時 git repo → commit → push --force → 刪掉臨時 repo。

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const BRANCH = "gh-pages";

function fail(msg) {
  console.error(`[deploy] ${msg}`);
  process.exit(1);
}

if (!fs.existsSync(path.join(DIST, "index.html"))) fail("找不到 dist/index.html，請先執行 npm run build");

let remote;
try {
  remote = execSync("git remote get-url origin", { cwd: ROOT }).toString().trim();
} catch {
  fail("讀不到 origin 的網址（git remote get-url origin）");
}

const tempGit = path.join(DIST, ".git");
const sh = (cmd) => execSync(cmd, { cwd: DIST, stdio: "inherit" });

fs.rmSync(tempGit, { recursive: true, force: true });
let ok = false;
try {
  sh(`git init -q -b ${BRANCH}`);
  sh("git add -A");
  sh(`git commit -q -m "deploy ${new Date().toISOString()}"`);
  console.log(`[deploy] 推送到 ${remote}（${BRANCH}）…`);
  sh(`git push -q --force "${remote}" ${BRANCH}`);
  ok = true;
} catch {
  // 錯誤訊息 git 已經印出
} finally {
  fs.rmSync(tempGit, { recursive: true, force: true });
}

if (!ok) fail("部署失敗，請看上面 git 的錯誤訊息");
console.log("[deploy] 完成。GitHub Pages 大約 1～2 分鐘後更新：Actions 分頁的 pages build and deployment 變成綠色勾即可。");
