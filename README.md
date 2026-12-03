# AGS 官方網站 — 第一版視覺 Demo

靜態 HTML/CSS/JS，無需建置。直接用瀏覽器開啟 `index.html` 即可瀏覽（需連網以載入字體與示意圖片）。

本機預覽伺服器（選用）：`node .claude/serve.js 5173` → http://localhost:5173

線上預覽：https://ags-website-demo.vercel.app（Vercel 團隊 Morcept Design Ltd，連結 GitHub `Morcept-pm/ags-website-demo`，推送到 `main` 即自動部署；`.claude/` 已用 `.vercelignore` 排除）

## 頁面

| 檔案 | 內容 |
| --- | --- |
| `index.html` | 首頁：滿版 Hero／品牌定位＋滿版圖／四大服務（半版滿版圖文左右交錯）／Selected Works（橫向滑動，統一比例）／From Concept to Production（滿版圖）／CTA／Footer |
| `archives.html` | 作品集：滿版頁首圖＋整齊三欄網格（統一 4:5）＋分類篩選（Lifestyle / Athletic / Boots / Leather） |
| `project.html?id=…` | 單一作品頁（由 `assets/js/works.js` 資料產生）：滿版輪播 Hero／作品資訊／Development 輪播（兩組輪播皆採 Enfold Easy Slider 樣式：左右箭頭、底部圓點，無縮圖列；建站時可直接用 Enfold 的 Easy Slider／Fullwidth Easy Slider 元件）／滿版圖／More works 橫向滑動／CTA（與其他頁統一，連到 Contact） |
| `about.html` | 滿版頁首、品牌定位、服務範圍（與首頁同樣的交錯圖文）、工作流程、品牌價值（沿用舊站 Friendship. Passion. Expertise.） |

## v2 調整（依客戶回饋）

- 版面以整齊為主：拿掉雜誌式錯位、重疊與大小不一的排列，統一對齊 12 欄網格與圖片比例。
- 增加滿版圖片：首頁 Hero 改為全版、新增兩段滿版圖帶；服務區改為一半滿版圖、一半文字的交錯排列；Archives 與作品頁頭改為滿版圖。
- 作品內頁加入輪播元件：共用元件在 `assets/js/main.js`（`[data-carousel]`），支援左右按鈕、拖曳／滑動、鍵盤方向鍵、縮圖切換與自動播放（系統設定「減少動態效果」時自動關閉）。

| `contact.html` | 聯絡頁：滿版頁首圖＋聯繫表單（Name*、Email*、Phone、How did you find us*、Subject*、Message*） |

選單 CONTACT、各頁 CTA「Get in touch」與 Footer 皆連到 `contact.html`。

聯繫表單目前為 Demo：有前端必填與 Email 格式驗證，送出後顯示感謝畫面，但**尚未串接收件信箱，不會真的寄出**（感謝畫面上有標註）。正式上線需接後端或表單服務（例如 WordPress 的 Contact Form 7／WPForms，或 Formspree 等），並確認收件 Email。「How did you find us」選項目前為：Search engine／Social media／Trade show or exhibition／Referral／Other，可依客戶需求調整。

## 視覺規範

- 字體：Archivo（Google Fonts，單一字族；標題用加寬字寬 + 大寫）
- 色彩：炭黑 `#141518`、暖白 `#F5F3EF`、石灰 `#E6E2DA`、輔助色取自 LOGO 的低彩度海軍藍 `#1F3A5C`
- LOGO：`assets/img/ags-logo-trim.png`（裁掉透明留白）與白色版 `ags-logo-white.png`（深色 Hero 用）

## 待客戶確認／替換（Demo 中皆為示意）

1. **聯絡 Email**：舊站未公開 Email，目前按鈕為空白收件者的 mailto，Footer 標示「Email address to be confirmed by AGS」。
2. **作品資料**：`assets/js/works.js` 內 12 件作品的名稱、分類、說明皆為版面示意；Client / Year 顯示 To be confirmed。
3. **圖片**：全部為 Unsplash 示意圖（外連），正式上線請替換為 AGS 自有作品與工廠／開發照片。
4. **ABOUT**：依指示暫時保留作為示意；未放入企業歷史、工廠規模、產能、合作品牌等未確認資訊。
5. 地址、電話、社群帳號依指示未放入。
