# BlendVision／課程資料作業交接 README

最後更新：2026-08-17  
用途：讓新的 Codex 對話能快速接手本串工作。請先閱讀本文件，再對指定的 Google Sheet／Drive 做「讀取 → 確認 → 寫入」。

## 共通原則

- 所有 Google Sheet 都是正式資料；未被明確要求時，不要新增、刪除、排序或覆寫既有欄位。
- 寫入前先讀取目標欄位、標題列、資料驗證與現有值；只更新明確指定的儲存格。
- 以課程或章節標題對照時，容許全半形、Unicode 組合字（例如 `はじめに`）與連續空白的差異；但不要用模糊猜測來填 `content_id`。
- 每一批外部操作（Drive 改名、BlendVision 匯入、Sheet 批次寫入）完成後都要立即核對該批結果，再處理下一批。
- 使用者已登入 Google 與 BlendVision；若連線或權限失效，請請使用者重新登入，不要自行嘗試繞過權限。

## 重要連結與分頁

主工作簿：[`Programs_Upload_Template`](https://docs.google.com/spreadsheets/d/17JnHNlyGtWSFdkvrPfXZTPCnPFRZ6pnbsunN7BNLncQ/edit)

| 用途 | 分頁 | gid |
| --- | --- | --- |
| 課程分類／階層 | `License_level` | `1132991199` |
| CPM VOD 對照來源 | `part II vod name update` | `301662542` |
| 課程說明與 program ID | `Program_description_本番_0807` | `2048717232` |
| 課程安排與 content ID | `Programs_arrangement_本番` | `902880215` |

分類參考工作簿：[`BlendVisionAIM_登録用講座一覧（久光様用）`](https://docs.google.com/spreadsheets/d/1a0YSYnWTh6sFkjAIjoLodVsQpTEgHSxB_rTUMTSIwHo/edit?gid=0#gid=0)

Drive 主資料夾：[`課程素材資料夾`](https://drive.google.com/drive/folders/1XiBzKavJajw-zr42uhYJ0xAXH-9AuDTu)

第 #100 課素材資料夾：[`#100`](https://drive.google.com/drive/folders/17ZItBTFzAKbTpK1pZdp16Uza0XSBel0S)

BlendVision Library：[`影片庫`](https://app.one.blendvision.com/ja/library/video)

BlendVision VOD：[`VOD 清單`](https://app.one.blendvision.com/ja/vod)

## 工作 1：課程分類（License_level）

### 目的

為課程填寫／更新第一層與第二層分類，供後續上架與呈現使用。

### 來源與規則

- 以分類參考工作簿中的最新版 `シート2` 為準；使用者曾說該分頁在第 85 行以後有更新。
- 新版的第二層分類已取代舊的概括分類，不要再建立或使用 `DX → DX`、`ビジネス → ビジネス`。
- 判斷不確定的課程，先保留／標示給客戶確認；不要自行創造新分類。
- 曾特別被提出需要客戶確認的情境：UX／プロダクト通常偏 DX，但少數課程可能被歸到ビジネス或マネジメント。詢問客戶時可簡短說：
  - 「分類上有幾項想再確認，已在 Sheet 標注，麻煩協助 double check。以 UX／プロダクト為例，一般會歸在 DX，但目前有些課程位於ビジネス／マネジメント；若此方向正確，我們會依此新增或保留分類。」

### 已知最新修正（シート2 第 85 行後）

以下是最近一次依使用者更新寫入／調整過的對照，後續若參考表再變動，應以參考表為準：

| 編號 | 第一層 | 第二層 |
| --- | --- | --- |
| 79 | ビジネス | ビジネス一般 |
| 81 | ビジネス | ビジネス一般 |
| 80 | コミュニケーション | ビジネスコミュニケーション |
| 88 | 思考 | セルフマネジメント |
| 51 | DX | UX／プロダクト |
| 56 | DX | UX／プロダクト |
| 98 | マーケティング | マーケ基礎／戦略 |
| 99 | DX | UX／プロダクト |
| 60 | DX | データ分析 |
| 93 | コミュニケーション | ビジネスコミュニケーション |
| 100 | コミュニケーション | 交渉／合意形成 |
| 64 | 思考 | セルフマネジメント |
| 55 | ビジネス | 営業マネジメント |
| 54 | ビジネス | 営業マネジメント |
| 67 | ビジネス | 事業開発／イノベーション |
| 70 | マネジメント | 組織／チームマネジメント |
| 78 | ビジネス | ビジネス一般 |

### 2026-08-17：Program sheet 的 `topic_labels` 同步

- 實際上架用值位於 `Program_description_本番_0807` 的第 4 行（`A4:AY4`），欄位名為 `topic_labels`。
- 最新、完整的兩層標籤是使用者放在第 23 行（`A23:AY23`）。2026-08-17 已將 `B23:AY23` **以值覆蓋**同步到 `B4:AY4`。
- 格式為「第一層,第二層」，例如 `DX,UX / プロダクト`；**逗號後不要加空格**。
- 日後若使用者再次更新第 23 行，先讀取 `A4:AY4` 與 `A23:AY23`，確認兩者的欄位名稱皆為 `topic_labels`，再將 `B23:AY23` 複製為值到 `B4:AY4`。不要改 A 欄欄名，也不要改儲存格格式。
- 若只要求補空白，才僅更新第 4 行空白欄；若說「重填／同步」，則以第 23 行整列覆蓋 B:AY。

## 工作 1B：Program_description_本番_0807 的欄位補值

### 重要範圍

目標分頁：`Program_description_本番_0807`（gid `2048717232`）。

| 列 | 欄位 | 用途／操作規則 |
| --- | --- | --- |
| 4 | `topic_labels` | 正式上架用課程標籤；來源為目前的第 23 行。詳見「工作 1」的同步規則。 |
| 11 | `author_title` | 講師職稱；使用者曾要求以第 23 行提供答案時，只填原本空白的欄位，不能覆寫既有職稱。 |
| 17 | `cert_template_id` | BlendVision 證書範本 ID；51～100 的 50 個值已全部填妥。 |

### `author_title` 的已知處理原則

- 遇到「第 11 行沒填的填妥，答案在第 23 行」時，**只補第 11 行空白儲存格**，保留非空白值。
- 已特別核對、不可因座標錯位覆蓋的既有值包含：`B11`、`U11`、`AA11`、`AN11`、`AV11`。
- 寫入前一定讀取精確範圍與欄位位置；Google Sheets API 的 row/column index 為 0-based，避免誤寫相鄰欄。

### `cert_template_id` 已完成狀態

- 51～100 對應的 50 個 `cert_template_id` 已寫入第 17 行（`B17:AY17`）並驗證。
- 「価値提案から継続的改善までを設計するプロダクトマネジメント入門」（Program #99，欄 B）的證書 ID 為：
  `d9b6e7f6-73aa-410d-a4b9-55b77e771ed5`
- 若使用者誤刪某個 ID，先以課程標題與欄位定位，再只修復該單一儲存格，不要整列重貼。

## 工作 2：課程章節名稱與 Drive 檔名

### 目的

對 #51～#100 的每一課，從課程頁面讀取 chapter 名稱，並把 Drive 裡的 MP4 改成規範名稱。

### 操作流程

1. 在分類參考工作簿從 D53（編號 51）開始，讀取課程標題與 H 欄 URL。
2. 打開 H 欄 URL，讀取右側的 chapter 標題與順序。
3. 在 Drive 主資料夾找到同課程的資料夾，格式通常是 `#編號_課程ID_標題`。
4. 將影片依章節順序命名為：`課程ID_章節序號 章節標題.mp4`。
   - 例：`46_1 データサイエンティスト概要.mp4`
   - **副檔名必須保留 `.mp4`**；不要改成 `.mp3`。
5. 若該課程實際影片數少於 chapter 數，僅改存在的影片，並記錄缺少的檔案；#73 是已知例子，只有 3 支 MP4 時先改這 3 支。
6. #100 素材不在主資料夾，應改到上述獨立 #100 資料夾處理；其中有 9 支 MP4。

### 圖片命名規則

每個課程資料夾內通常包含兩張圖片：バッチ與サムネイル／Thumbnail。依課程編號與課程 ID 統一命名：

- `#73_136_バッチ.png`
- `#73_136_サムネイル.png`

來源檔名可能包含 `Credlyバッチ` 或 `THUMBNAIL`，以圖片用途而不是原始冗長檔名判斷。

## 工作 3：Programs_arrangement_本番 的課程結構

### 分頁與欄位

目標：`Programs_arrangement_本番`（gid `902880215`）

| 欄位 | 意義 |
| --- | --- |
| A | `program_id` |
| B | `program_title` |
| C | `type`（`main_category` 或 `content`） |
| D | `name` |
| E | `content_id` |

### 結構規則

每個課程應依下列順序建立：

1. `main_category`：D 填課程標題。
2. 每個 chapter 一列 `content`：D 填 `課程ID_序號 章節標題`。
3. `main_category`：D 固定填 `テスト`。
4. 一列 `content`：D 再填一次課程標題，作為測驗內容。

`program_id` 需從 `Program_description_本番_0807` 以課程標題對應取得，再放入該課程的所有 Arrangement 列。

### 已完成的內容

- #51～#100 的 chapter 結構已建立。
- #51～#100 的 `program_id` 已由 `Program_description_本番_0807` 對照填入。

## 工作 4：CPM content_id 補入 Arrangement

### 來源與對照規則

來源：同一主工作簿的 `part II vod name update`（gid `301662542`）。

來源欄位：

| 欄位 | 意義 |
| --- | --- |
| A | `content_id` |
| B | `vod_id` |
| C | `cpm_title` |
| D | `vod_name` |

目標：`Programs_arrangement_本番` 的 E 欄 `content_id`。

對照方式：只對 `type = content` 的列，用來源 `cpm_title` 對目標 `name` 比對後填入 `content_id`。比對時可正規化 Unicode／全半形／空白，並可忽略 `.mp4` 副檔名；不要用內容相似度猜 ID。

### 2026-08-12 已完成結果

- 新填入 242 筆。
- 目標內容列共 348 筆；其中 245 筆已有 `content_id`（包含原先已有的 3 筆）。
- 242 筆新／可對照項目已逐筆驗證為正確的 CPM ID。
- 尚有 103 筆空白；原因是**指定來源分頁的 A:D 範圍中沒有同名的 `cpm_title`／`vod_name`，不是 Arrangement 沒有該章節**。
- 例如在來源分頁搜尋 `48_1 はじめに` 與 `情報セキュリティーの基礎とリスク対応` 都是 0 筆；但它們確實存在於 Arrangement，正等待另一份 CPM 來源提供 ID。

### 下一步

若使用者提供另一個 CPM 匯出表／分頁，應以該來源補完這 103 筆：

1. 先確認該來源有 `content_id` 與可用的章節名稱欄位。
2. 先做匹配統計與未匹配清單，讓使用者確認來源正確。
3. 只填 E 欄目前空白、`type = content` 的列；不要覆寫既有 ID。
4. 寫入後讀回所有寫入範圍，確認每筆 ID 與來源一致。

## 工作 5：影片匯入 BlendVision Library

### 目標

將 #52 以後的影片從 Drive 匯入 BlendVision Library。使用者要求「一批就存一次」，一開始曾要求先以 3 組測試。

### 操作原則

1. 每次只處理小批次（建議 3 個課程或更少，視介面一次可選數量）。
2. 從正確課程資料夾選取已完成規範命名的 MP4。
3. 在 BlendVision 的新增影片頁面選取並儲存；確認成功回到 Library 後再進下一批。
4. 先檢查同名檔是否已在 Library，避免重複匯入。
5. 對 #57 的缺漏，使用者曾要求「先把 57 補齊」；接手時先確認 #57 是否已全數存在於 Library。

### 注意

- 使用者曾討論以 BlendVision API 自動上傳，但最後決定**不新增 Dashboard 功能**，改由介面慢慢匯入並逐批儲存。
- 不要在未被要求時修改本機 BV Dashboard 專案。

## 工作 6：從 Library 建立 VOD 與設定編碼

### 目的

把已匯入 BlendVision Library 的影片建立為 VOD 編碼工作。這是有外部副作用的操作：按下「エンコーディング開始」後會建立實際的編碼工作。因此必須把「選片／設定」和「最終送出」視為兩個明確階段。

### 已確認的標準設定

使用者目前確認要套用的設定如下；若使用者另有指示，應以新指示覆蓋。

| 區域 | 設定 |
| --- | --- |
| 一般 → 上傳 | `ライブラリ`（從 Library 選影片） |
| 一般 → Profile Set | `H.264-720P-ONLY-30fps`（720p only） |
| コンテンツ保護 | DRM：On |
| メタデータ → ソースタイプ | `一般`（general） |
| メタデータ → 要約 | On |
| メタデータ → クリップとタグ | On（標籤／片段） |
| メタデータ → 字幕 | On |
| 字幕顯示名稱 | `日本語` |
| 言語設定（クリップとタグ） | `Japanese (Japan)` |

### 手動操作流程

1. 前往 VOD → `VOD 追加`。
2. 在「一般」選擇 `ライブラリ`，依使用者指定的 Library 頁面範圍逐頁勾選影片。
   - 每頁目前為 5 支影片；跨頁後已勾選狀態會保留在同一個未重新整理的頁面。
   - 選完後務必按 `保存`，確認畫面出現「選択されたビデオ」清單。
   - 若瀏覽器／頁面重新載入或中斷，未送出的勾選通常會消失，必須從指定範圍重新選取。
3. 選擇 Profile Set：`H.264-720P-ONLY-30fps`。
4. 到「コンテンツ保護」開啟 DRM。
5. 到「メタデータ」依上表開啟摘要、剪輯／標籤、字幕，填入 `日本語` 並選 `Japanese (Japan)`。
6. 送出前最少核對：選取支數、Profile Set、DRM、摘要、剪輯／標籤、字幕、字幕名稱與日語設定。
7. 最後才按 `エンコーディング開始`。介面會出現權限確認，按 `はい` 才會真正建立工作。
8. 送出後應回到 VOD 清單，核對新列顯示 `エンコード中` 或其他預期狀態。

### 目前已建立／已準備的 VOD 狀態

- `270_4 プロトタイピングによる高速な学習.mp4` 已於 2026-08-10 以手動介面建立，送出後顯示 `エンコード中`。
- 另有早期 API 測試工作：`270_2 体験設計と仮説検証サイクル.mp4`。**不要刪除，也不要再以 API 建立新 VOD，除非使用者明確重新授權。**
- 2026-08-10 已將 Library 第 2–49 頁、每頁 5 支、共 **240 支**選入同一批，且套用上述設定，停在「エンコーディング開始」前交由使用者最後送出。
  - 此批是「未送出前」的頁面狀態；新對話接手時不可假定仍保留，應先查看 VOD 清單是否已出現該批工作，再決定是否重選。

### API／本機腳本備註

- 使用者曾提供 `/Users/kkbjp-pc165/Desktop/BV-script-UploadJob for NK` 的腳本與 `.env`，其中可列出當日 Library 影片。
- API 列出 Library 影片的端點曾確認為：
  `GET https://api.one.blendvision.com/bv/cms/v1/library/files?current_page=1&items_per_page=5&type=FILE_TYPE_VIDEO`
- 目前使用者的決策是：**VOD 建立改用手動 UI，不要直接執行 API 建立工作。**
- 讀取／列清單可以協助核對；任何會建立、刪除或重送 VOD 的 API 呼叫，均需使用者當下明確同意。

## 工作 10：Program topic_labels 同步

### 目的

將 `License_level` 的最新分類同步至 `Program_description_本番_0807`，作為 BlendVision Program 的 `topic_labels`。

### 欄位與對照規則

來源分頁：`License_level`（gid `1132991199`）。

| 來源欄位 | 欄位名 | 用途 |
| --- | --- | --- |
| C | `cat_name` | 第一層標籤 |
| G | `space_name` | 第二層標籤 |
| J | `content_name` | 課程標題（對照鍵） |

目標分頁：`Program_description_本番_0807`（gid `2048717232`）。

- 以 `content_name` 與 Program 的 `program_title` 精準對照。
- 將 `cat_name` 與 `space_name` 以半形逗號連接，格式為 `第一層,第二層`。
- 寫入 `topic_labels` 列（目前是橫向表格的第 4 列）；只更新該欄位，不更動其他 Program 資訊。
- 範例：`分析結果をもとにしたプロダクト改善の手法を学ぶ` → `DX,UX / プロダクト`。

### 2026-08-12 已完成結果

- `Program_description_本番_0807` 的 50 門課程均已完成精準對照並回填。
- 已讀回驗證 50/50 筆，沒有未匹配或寫入差異。
- 若日後 `License_level` 分類更新，重跑前必須重新讀取 C、G、J 欄並做完整匹配統計；不要沿用舊的分類快照。

## 工作 11：BV Dashboard Program CSV 匯入

### 正確操作流程

Dashboard：[`BV Dashboard`](https://kkcjp.github.io/bv-dashboard/)，位置為「CPM 管理 → Program」。

1. 先按「讀み込み／載入」，等待 Program 與 Arrangement 的完整檢查完成。
2. 按「CSV（Program 情報）」選擇 CSV。此步驟只讀取 CSV，**不會立刻上傳或更新**。
3. 畫面出現預覽後，再按「Program 情報のみ（新規作成あり）」；此按鈕才會真正建立或更新 Program。
4. 在 log 中確認每門課程的結果，並到 Program 清單重新載入驗證。

### 已知行為與排查

- 2026-08-17 實測：目前 PROD 清單為 100 個 Program。按「載入」後會逐筆讀取 Arrangement，因此需要約 45 秒；進度會依序顯示 `30/100件 確認中...`，最後顯示 `100件 / 空:6件 / 重複:0件`。這是正常等待，不是無反應。
- 畫面中有 6 門 Program 的 Arrangement 顯示為空；這與 CSV 的 Program 資訊上傳是不同問題，不能因為它們顯示空白就重建 Program。
- CSV 有 `program_id` 時優先以 ID 對照；ID 不存在於目前環境時，Dashboard 才以標題再對照。沒有 ID 時，會以標題找既有 Program；仍找不到才新建。
- Program 資訊模式會保留既有 Arrangement，只更新 CSV 中有填值的欄位（patch 模式）。因此可用來更新 `topic_labels`、highlight、講師資訊等，不應清空 Arrangement。
- Arrangement 更新要使用「CSV（Arrangement）」與「Arrangement のみ（新規作成なし）」，並確保每個 content 都已具備正確的 `content_id`。

## 工作 7：課程 About 文字與下載資料連結

### About 格式規則

About 欄位使用下列可閱讀的純文字標記；不要把這段規則本身寫進內容：

- 段落之間以空行分隔。
- 條列使用 `-` 或 `・`。
- 粗體使用 `**文字**`。
- 連結格式是 `文字 (URL)`。
- 藍底強調使用 `==文字==`。

### 下載資料區塊（已確認的兩種模式）

**僅一份資料**：下載標題本身有 URL，直接按標題下載。

```text
👉 資料をダウンロード⇩ (URL)
```

**多份資料**：外層下載標題也可有 URL；下方的各資料連結左右並排，並用全形括號。不要使用 Markdown `[文字](URL)`，系統會把 URL 直接顯示在畫面。

```text
⇩資料をダウンロード⇩ (URL)
【ワークシートPPT (URL)】　【資料PDF (URL)】
```

### 已知注意事項

- 若上傳後畫面出現長長的 URL，通常是因為使用了 Markdown 方括號連結；改用上述 `文字 (URL)` 格式。
- `Program_description_本番_0807` 的 About 內容曾分批依此規則調整。新增或修正時只動使用者指定的課程欄位。
- `author_desc` 遺漏時，先確認匯入來源該欄是否有值、以及目標列是否為正確的 `author_desc`；不要把 About 內容填到作者欄位。

## 工作 8：#51～#100 的サムネイル、バッチ與 Program 對應

### 本機檔案與原檔保護

- 使用者已手動下載原始素材；**Downloads 裡的原檔不得修改或刪除**。
- 修改後的成品放入 `51以後_サムネイル` 資料夾，以成品取代該資料夾內的版本；原檔留在 Downloads，作為可回復來源。
- サムネイル檔名須包含課程編號／課程名稱，方便後續 mapping；バッチ與サムネイル應分開資料夾管理。

### サムネイル規格與修圖原則

- 支援格式：png、jpg、jpeg；檔案小於等於 5 MB；比例必須為 16:9。
- 不能僅為湊 16:9 而留下明顯白邊／色邊。
- 不能裁掉人物、臉、重要文物、標籤或文字。
- 優先讓主視覺自然延展到 16:9，保持原圖的構圖比例：例如人物原本到腰，不要為補畫面而突然延到腿；文字與 label 原本靠邊時，也不要變成四周有不自然的大空白。
- 使用者對 #51 的期望範例是：畫面滿版、保留人物與標題，沒有厚邊框，整體像原設計而非單純置中加背景。

### Dashboard mapping

- Dashboard：[`bv-dashboard`](https://kkcjp.github.io/bv-dashboard/)
- 使用者已批次上傳圖片；接手時主要任務是找出**沒有自動配對到**的圖片，依檔名與課程標題補對應到正確 Program。
- 先處理使用者指定的未完成編號，再進行批量 mapping。歷史上待處理清單包括：#66、#68、#70、#73–77、#79–87、#89、#91–95、#97、#100；接手前務必重新在 Dashboard 確認目前未配對清單，勿假定仍相同。

## 工作 9：證書範本與バッチ

### 目標

將 #51～#100 的バッチ上傳並配到對應的 BlendVision Certificate Template，再把 template ID 回填到 `Program_description_本番_0807`。

### 已完成

- 51～100 的證書範本／ID 已建立並回填到 `cert_template_id`（第 17 行），詳見「工作 1B」。
- 使用者要求先把 cert ID 全數填回 Sheet，這一步已完成。

### 接手操作

1. 先確認該 Program 的課程標題、バッチ檔與現有 Certificate Template。
2. 上傳或替換バッチ前，檢查檔案名稱與圖片格式；不要誤把サムネイル當成バッチ。
3. 完成後記錄／核對 template ID，若 Sheet 已有正確值不要重寫。
4. 任何會覆蓋既有模板或公開設定的動作，先在介面確認目標名稱再執行。

## 新對話的建議開場指令

可把下列文字貼給新的 Codex 對話：

> 請先閱讀 workspace 中的 `WORK_HANDOVER.md`，依其中的共通原則接手 BlendVision 課程資料作業。此次要處理的是「[請填入工作 1～6 其中一項及具體範圍]」。先讀取目標與來源並回報比對結果，再做最小範圍的寫入／操作，完成後驗證。
