<p align="center">
  <img src="shell/icons/icon-192.png" width="100">
</p>

<h1 align="center"> GymSuite </h1>

<h5 align="center">
  紀錄運動、分析表現，一個App內完成。真水。
</h5>

<p align="center">
  <a href="./README.md">English</a> /
  <a href="./README.zh-TW.md">繁體中文</a>
</p>

## 什麼是 GymSuite？

GymSuite 將 [GymReco](https://github.com/RubyChenHaii/gymreco) 與 [GymStats](https://github.com/RubyChenHaii/gymstats) 整合至同一個 Progressive Web App。

使用 GymReco 記錄你的訓練，

並透過 GymStats 查看訓練歷史、統計數據與成就系統——所有功能都能在同一個 App 環境中使用。

透過共用 localstorage 的機制，GymStats 能直接存取 GymReco 所建立的訓練紀錄，無須手動匯出或匯入資料。

**記錄一次，隨時分析。**

## 線上體驗

使用 iPhone Safari 或 Android Chrome 開啟：

👉 https://rubychenhaii.github.io/gymsuite/

接著選擇：**分享 → 加入主畫面**，即可享有全螢幕使用體驗。

## 整合的應用程式

GymSuite 透過 Git Submodules 技術整合 GymReco 與 GymStats，讓專案在維持獨立開發與管理的同時，提供統一的使用體驗。

| App                                                                | 說明                             | Repository                               |
| ------------------------------------------------------------------ | -------------------------------- | ---------------------------------------- |
| <img src="shell/icons/app-gymreco.png" width="50" alt="GymReco">   | **GymReco**：訓練紀錄            | https://github.com/RubyChenHaii/gymreco  |
| <img src="shell/icons/app-gymstats.png" width="50" alt="GymStats"> | **GymStats**：數據分析與成就系統 | https://github.com/RubyChenHaii/gymstats |

GymReco 與 GymStats 也提供獨立的 Progressive Web App 版本。

兩個專案仍各自獨立開發與維護，使用者可以依照需求，選擇使用獨立版本，或是整合後的 GymSuite 體驗。

## 資料與隱私

GymSuite 將訓練資料儲存在你的裝置本機。

**在 GymSuite 內部**，GymReco 與 GymStats 共用相同的儲存環境，讓兩個 App 都能存取訓練紀錄。

- 無須註冊帳號。

- 不使用雲端資料庫或伺服器端儲存訓練資料。

- 訓練紀錄保留在你的裝置上。

- GymStats 讀取透過 GymReco 記錄的訓練資料。

你的資料不會自動同步至其他裝置。

## 資料遷移與備份

GymSuite、GymReco 獨立版與 GymStats 獨立版使用彼此獨立的儲存環境。

**原本儲存在 GymReco 與 GymStats 獨立版中的資料，不會自動遷移至 GymSuite。**

若要遷移資料：

1. 從 GymReco 獨立版匯出訓練資料備份。

2. 開啟 GymSuite 內的 GymReco。

3. 匯入先前匯出的備份檔案。

**重要提醒：** 將 GymSuite 從主畫面移除，可能導致其中儲存的資料永久遺失。移除 App 前，請務必先匯出備份。

## 專案結構

```text
gymsuite/
├─ apps/            Git Submodules（gymreco、gymstats）
├─ shell/           入口頁面、Service Worker、manifest、icons
├─ scripts/
│  ├─ build.js
│  └─ deploy.js
└─ package.json
```

## 開發

首次設定：

```bash
git clone --recurse-submodules https://github.com/RubyChenHaii/gymsuite.gitcd gymsuite
```

更新並部署（一鍵執行）：

```bash
npm run release
```

## 授權條款

GymSuite 針對原始碼與原創視覺素材採用不同的授權條款：

| 內容                                 | 授權條款                                                                  |
| ------------------------------------ | ------------------------------------------------------------------------- |
| 原始碼、腳本與設定檔                 | [MIT License](https://github.com/RubyChenHaii/gymsuite/blob/main/LICENSE) |
| 原創圖示、標誌（Logo）與視覺美術素材 | [CC BY-NC 4.0](./LICENSE-ASSETS.md)                                       |

**注意：** 早期版本的 GymSuite 皆以 MIT License 發布，並未明確排除視覺素材。關於更新後的授權條款細節，請參閱 [LICENSE-ASSETS.md](LICENSE-ASSETS.md)。

位於 `apps/` 目錄下的 GymReco 與 GymStats 為獨立專案，各自適用其專屬的授權條款。
