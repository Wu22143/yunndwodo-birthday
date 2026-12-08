# ☁️💗 Happy Birthday 芸朵朵

獻給 [芸朵朵](https://x.com/yunndwodo) 的生日網站，純 HTML/CSS/JS，不需要任何安裝或編譯，直接放上 GitHub Pages 就能用。

## 網站流程

1. **倒數畫面**：生日前打開連結只會看到倒數（到當天 00:00 自動解鎖）
2. **開場雲朵**：點一下雲朵 🎁 → 彩帶爆開
3. **主視覺**：Happy Birthday 芸朵朵 + 飄雪（朵朵最愛冬天 ❄️）
4. **吹蠟燭**：點蠟燭或對麥克風吹氣，全部吹熄會有彩帶
5. **這幾年時間軸**：和朵朵的回憶
6. **小相簿**：有放圖才會出現，點圖可放大
7. **一封信**：點信封打開
8. **頁尾**：Twitch / X / lit.link 連結

右下角有下雪開關（有設定音樂的話也會有音樂開關），在頁面任意處點擊會冒出小愛心。

## ✏️ 要改內容？只改 `config.js`

| 欄位 | 說明 |
|---|---|
| `birthday` | **⚠️ 一定要改成真正的生日**（`YYYY-MM-DD`） |
| `lockUntilBirthday` | `true` = 生日前鎖住只顯示倒數 |
| `candles` | 蠟燭數量 |
| `music` | 背景音樂路徑，例如 `assets/music.mp3`（請用有授權的音樂） |
| `timeline` | 時間軸，可自由增減 |
| `gallery` | 相簿圖片，圖片放在 `assets/` |
| `letter` | 最後那封信，一段一個字串 |
| `fromName` | 署名 |

> 💡 想在生日前自己先看完整內容：網址後面加 `?preview`
> 例如 `https://你的帳號.github.io/Birthday/?preview`

### 放圖片
把圖片（例如繪師的祝賀圖、合照）放進 `assets/` 資料夾，然後在 `config.js` 加：

```js
gallery: [
  { src: "assets/fanart1.jpg", caption: "生日賀圖", author: "@繪師帳號" },
],
```
使用別人的圖請先取得作者同意並標註作者喔。

## 🖥️ 本機預覽

直接雙擊 `index.html` 也能開；或在資料夾裡執行：

```powershell
python -m http.server 5500
```
然後打開 http://localhost:5500/?preview

## 🚀 部署到 GitHub Pages

### 方法 A：網頁上傳（最簡單）
1. 登入 GitHub → 右上角 **+** → **New repository**
2. 名稱例如 `duoduo-birthday`，選 **Public** → Create
3. 點 **uploading an existing file**，把這個資料夾裡的所有檔案（`index.html`、`style.css`、`script.js`、`config.js`、`assets/`、`.nojekyll`）拖進去 → **Commit changes**
4. 進入 repo 的 **Settings → Pages**
5. **Source** 選 `Deploy from a branch`，Branch 選 `main`、資料夾 `/ (root)` → **Save**
6. 等 1–2 分鐘，網址會是：`https://你的帳號.github.io/duoduo-birthday/`

### 方法 B：用 git 指令
```powershell
git init
git add .
git commit -m "Happy Birthday 芸朵朵"
git branch -M main
git remote add origin https://github.com/你的帳號/duoduo-birthday.git
git push -u origin main
```
然後一樣到 **Settings → Pages** 開啟。

### ✅ 上線前檢查
- [ ] `birthday` 改成正確日期
- [ ] 信件內容改成你想說的話
- [ ] 用手機打開 `?preview` 跑一遍完整流程
- [ ] 生日當天把連結（**不要**帶 `?preview`）傳給朵朵 🎉
