# GymSuite

GymReco 與 GymStats 的單一入口 PWA。加入主畫面後，兩個 App 在同一個容器裡共用資料：在 GymReco 記錄的訓練，GymStats 會即時讀到，不需要匯出匯入。

A single home-screen PWA that bundles GymReco and GymStats. Inside GymSuite both apps share the same storage, so GymStats reads your GymReco workouts live — no export/import needed.

**▶ 開啟 GymSuite / Open GymSuite：https://rubychenhaii.github.io/gymsuite/**

iPhone：用 Safari 開啟上面的網址 → 分享 → 加入主畫面。
iPhone: open the link in Safari → Share → Add to Home Screen.

## 包含的 App / Included apps

| App | 說明 | Repo | 授權 / License |
|---|---|---|---|
| GymReco | 健身紀錄 / Workout log | https://github.com/RubyChenHaii/gymreco | MIT |
| GymStats | 統計與成就 / Stats & medals | https://github.com/RubyChenHaii/gymstats | 程式碼 GPL-3.0-or-later；圖片與美術素材 CC BY-NC 4.0 |

兩個 App 也各自有獨立的 PWA，持續獨立維護。
Both apps are also available as standalone PWAs and are maintained independently.

## 注意事項 / Notes

- **GymSuite 的資料和獨立版 App 是分開的。** 主畫面上的 GymSuite、GymReco、GymStats 各自有獨立的儲存空間。要把資料搬進 GymSuite：在原本的 GymReco 匯出備份 → 在 GymSuite 裡的 GymReco 匯入。
- **刪除主畫面的 GymSuite 會一併刪除它裡面的資料**，刪除前請先在 GymSuite 裡的 GymReco 匯出備份。
- 子 App 的「回到 GymSuite」在各 App 的 About／設定裡。
- GymSuite data is separate from the standalone apps. To move your data in, export a backup from your standalone GymReco and import it into GymReco inside GymSuite. Removing GymSuite from the home screen deletes its data — export first.

## 結構 / Structure

```
gymsuite/
├─ apps/            git submodules（gymreco、gymstats，追蹤各自的 main）
├─ shell/           入口頁（純 HTML／CSS／JS）、Service Worker、manifest、icons
├─ scripts/
│  ├─ build.js      子 App 用子路徑 build（REACT_APP_SUITE_URL=/gymsuite/）＋組裝 dist/
│  └─ deploy.js     把 dist/ 強制推成 gh-pages 分支
└─ package.json
```

- main：原始碼與 submodule 指標；gh-pages：部署成品（每次整個覆蓋）。
- 子 App 在 `/gymsuite/gymreco/`、`/gymsuite/gymstats/`，各自有自己的 Service Worker 與快取；外殼的快取命名為 `gymsuite:/gymsuite/:<版本>`。

## 開發 / Development

初次設定 / First-time setup:

```
git clone --recurse-submodules https://github.com/RubyChenHaii/gymsuite.git
cd gymsuite
```

更新與部署（一行）/ Update & deploy (one command):

```
npm run release
```

會依序：把 submodule 更新到 GymReco、GymStats 各自 main 的最新版 → commit 並 push main → build 兩個子 App、組裝外殼 → 推到 gh-pages。
請先在 GymReco、GymStats 各自執行 `npm run release`，讓它們的 main 是最新的。

個別指令 / Individual scripts: `npm run update`（只更新 submodule）、`npm run build`（只組裝 dist/）、`npm run deploy`（build＋推 gh-pages）。

## 授權 / License

GymSuite 本體（`shell/`、`scripts/` 與根目錄設定檔）採用 [MIT](LICENSE)。
`apps/` 底下的 GymReco 與 GymStats 是獨立專案，依各自的授權。

The GymSuite shell and scripts are MIT-licensed. GymReco and GymStats under `apps/` are separate projects under their own licenses.
