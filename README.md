# BIA-Lab
Biomechanics Innovation & Application Lab, I-Shou University

## GitHub Pages 與登入管理
1. 請先確認 聯絡方式、照片及全部原始檔適合公開。免費公開儲存庫的歷史版本也能查閱。不要加入未發表、個資或密碼。請以教授帳號控制權限。
2. 使用 GitHub Desktop 建立新專案，主分支 main。解壓「GitHub 專案 ZIP」，將內部所有檔案放到專案根目錄，包括 .github、.pages.yml、content、assets、src、schema.json、build.cjs。請勿僅上傳 ZIP。提交並發佈至您選定的 GitHub 公開儲存庫。
3. GitHub 的 Settings → Pages → Source 選 GitHub Actions。到 Actions → Build and publish BIA Lab → Run workflow，成功後由 Pages 取得正式網址。若首次推送尚未設定 Pages 導致失敗，設定完成後重新執行即可。網址使用相對路徑，不需先設定學校網域。校方同意後再設定自訂網域及 HTTPS。
4. 進入 https://app.pagescms.org/ ，使用 GitHub 登入，安裝並只授權指定儲存庫，選 main，根目錄 .pages.yml 定義 11 個模組。先用一則可公開消息測試儲存、Actions 建置、雙語顯示與移除。後台透過 GitHub 權限管理，訪客點頁尾管理登入不會得到寫入權。此流程需由帳號持有人首次完成。
5. 成功連線後，以線上 CMS 為日常資料來源。請勿用過期離線版覆蓋線上檔案。備份請用 GitHub Desktop 拉取最新版本。復原可用 GitHub Desktop 的 History 撤銷對應提交並推送。資料驗證失敗時查看 Actions 紀錄後修正，舊站維持上一成功版本。
6. 本機進階建置可在專案根目錄用 Node.js 22 執行 node build.cjs。無須安裝相依套件。node build.cjs --proof 產生顯示圖框的預覽。每次重新產生 dist，勿在 dist 直接修改。若分類、欄位或版型改變，連同 schema.json、.pages.yml 與 src 一起維護。若要只部署純靜態網站，可另用正式網站 ZIP 內容直接發布，但無法自動套用 CMS。
## 資料與限制
依林鼎勝教授 CV_20261123.pdf 第 1–8 頁及 BIA_Lab_v2(1).pptx 第 1–20 頁，略過第 13 頁未填範例。研究重點及英文為編輯版。七筆 DOI 依簡報對應。論文領域與代表作為編輯建議，國際研討會僅收錄履歷列出的 2010 年起資料。學經歷期間依履歷原載。請在投稿前查對原文題名、姓名、卷期與 BibTeX。無引文數或影響因子推估。首頁示意圖由 AI 產生，非研究數據。成員、研究計畫、最新消息尚無名單，新增後自動顯示。
線上設定文件可參考 https://pagescms.org/docs/ 及 https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages 。
