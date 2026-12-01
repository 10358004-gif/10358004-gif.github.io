# LINE BOT GAS Webhook

## 1. 建立 GAS

1. 在 Google Apps Script 建立新專案。
2. 將 `Code.gs` 的內容貼到編輯器。
3. 在「專案設定」的「腳本屬性」新增：
   - 名稱：`LINE_CHANNEL_ACCESS_TOKEN`
   - 值：LINE Developers 頻道的 Channel access token
4. 部署為「網頁應用程式」：
   - 執行身分：我
   - 具有應用程式存取權的使用者：所有人
5. 部署後複製「網頁應用程式網址」，填入 LINE Developers 的 Webhook URL。
6. 在 LINE Developers 頻道中開啟「Use webhook」。

## 2. 功能

收到 LINE 文字訊息後，會回覆：

```text
機器人讀到：使用者傳送的文字
```

若收到貼圖、圖片、影片、語音、位置或檔案，程式也會回傳對應的訊息說明。
