# Firebase 教學工具集 · Firebase Teaching Tools

森林經營研習與教學互動用的 Firebase 工具集，第一個上線工具是**即時文字雲**。

## 線上體驗

| 頁面 | 用途 | URL |
|------|------|-----|
| 首頁 | 導覽 | https://cct7366488-collab.github.io/firebase-teaching-tools/ |
| 提交頁 | 學生／參與者輸入 | https://cct7366488-collab.github.io/firebase-teaching-tools/submit.html |
| 展示頁 | 大螢幕即時文字雲 | https://cct7366488-collab.github.io/firebase-teaching-tools/display.html |

## 技術架構

- **前端**：純 HTML + CSS + ES Modules（無 build step）
- **資料庫**：Firebase Cloud Firestore（`asia-east1` 台灣區域）
- **即時更新**：Firestore `onSnapshot`
- **文字雲渲染**：wordcloud2.js via CDN
- **部署**：GitHub Pages（靜態託管）+ Firebase（資料層）

## 資料模型

Collection：`wordcloud_words`

| 欄位 | 型別 | 說明 |
|------|------|------|
| `word` | string (< 50) | 使用者提交的關鍵字 |
| `created_at` | timestamp | 伺服器產生的時間戳 |

## 安全設計

Firestore 規則（`firestore.rules`）採**加固版白名單**：

- ✅ 任何人可讀（公開展示所需）
- ✅ 任何人可新增（學生提交所需），但：
  - 僅允許 `word`, `created_at` 兩欄位
  - `word` 必須為字串且長度 1–49
  - `created_at` 必須為 timestamp
- ❌ 禁止更新（學生無法竄改他人提交）
- ❌ 禁止刪除（學生無法破壞展示）
- ❌ 未列於白名單的集合一律拒絕讀寫

管理者（老師）透過 Firebase MCP 或 Firebase Admin SDK 以高權限管理資料，繞過上述客戶端限制。

## 部署規則更新

修改 `firestore.rules` 後執行：

```bash
npx -y firebase-tools@latest deploy --only firestore:rules
```

## 本地測試

```bash
npx -y serve@latest -l 8787 .
```

然後開啟 <http://localhost:8787/>。

## 授權

MIT License · © 2026 陳朝圳
