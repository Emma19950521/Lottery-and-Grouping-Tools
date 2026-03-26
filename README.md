<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Lottery and Grouping Tools

This project is a React application powered by Vite and TailwindCSS for lottery and grouping utilities.

## 🚀 執行與測試 (Run Locally)

**環境要求:** Node.js

1. 安裝套件：
   ```bash
   npm install
   ```
2. 設定環境變數：將 `.env.example` 複製為 `.env` (或 `.env.local`)，並設定你的 `GEMINI_API_KEY`：
   ```bash
   cp .env.example .env
   ```
3. 啟動開發伺服器：
   ```bash
   npm run dev
   ```
4. 建置正式環境版本 (測試編譯是否成功)：
   ```bash
   npm run build
   ```

## 🌐 GitHub Actions 自動部署上線 (Deploy to GitHub Pages)

專案已內建 `.github/workflows/deploy.yml` 檔案，當您將程式碼推送 (Push) 到 GitHub 的 `main` 分支時，便會自動觸發部署流程到 **GitHub Pages**。

### 如何啟用 GitHub Pages 部署：
1. 進入 GitHub Repository 的 **Settings** 頁面。
2. 在左側選單找到 **Pages** (GitHub Pages)。
3. 將 **Source** 改為 **GitHub Actions**。
4. 若此專案並非在你的使用者主網域（而是 Repository 子路徑），`vite.config.ts` 中的 `base: './'` 已設定好支援相對路徑，部署後可直接開啟！

## 📄 Git Ignore 設定

專案已經將不需要的快取檔案、IDE 產生物、`node_modules` 與敏感資訊如 `.env*` 等獨立加入至 `.gitignore`。
這確保只有程式碼會進到 GitHub 儲存庫中，而不會外洩你的金鑰或塞滿編譯結果。
