/**
 * LINE Messaging API Webhook：讀取使用者訊息後回傳確認文字。
 * 需要先在 GAS 的「專案設定 > 腳本屬性」新增：
 * LINE_CHANNEL_ACCESS_TOKEN = LINE Developers 頻道的 Channel access token
 */

const LINE_REPLY_API = 'https://api.line.me/v2/bot/message/reply';

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return createJsonResponse({ ok: false, message: '沒有收到 Webhook 資料' });
    }

    const payload = JSON.parse(e.postData.contents);

    for (const event of payload.events || []) {
      if (event.type === 'message' && event.replyToken) {
        const message = event.message || {};

        let receivedText = '';
        if (message.type === 'text') {
          receivedText = message.text || '';
        } else if (message.type === 'sticker') {
          receivedText = `貼圖（packageId: ${message.packageId}，stickerId: ${message.stickerId}）`;
        } else if (message.type === 'image') {
          receivedText = '圖片訊息';
        } else if (message.type === 'video') {
          receivedText = '影片訊息';
        } else if (message.type === 'audio') {
          receivedText = '語音訊息';
        } else if (message.type === 'location') {
          receivedText = `位置：${message.address || '未提供地址'}`;
        } else if (message.type === 'file') {
          receivedText = `檔案：${message.fileName || '未提供檔名'}`;
        } else {
          receivedText = `${message.type || '未知類型'} 訊息`;
        }

        replyTextMessage(event.replyToken, `機器人讀到：${receivedText}`);
      }
    }

    return createJsonResponse({ ok: true });
  } catch (error) {
    console.error(error);
    return createJsonResponse({ ok: false, message: error.message });
  }
}

function replyTextMessage(replyToken, text) {
  const accessToken = PropertiesService.getScriptProperties()
    .getProperty('rvcFgpczJyk1p+GsKPcdrfurCBSEuM0ZghKNCi0VGplL3Cm4WGOtB8l49lxcQNDTloC59G6icRdXIbg2Kk63wAkuePJdJw5xK2qM8Pe0A8yAudDBphdNrsdhzkWNzf/FMKBXIpec0sJCo+GrIL3XqAdB04t89/1O/w1cDnyilFU=');

  if (!accessToken) {
    throw new Error('請先設定腳本屬性 LINE_CHANNEL_ACCESS_TOKEN');
  }

  const response = UrlFetchApp.fetch(LINE_REPLY_API, {
    method: 'post',
    muteHttpExceptions: true,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`
    },
    payload: JSON.stringify({
      replyToken: replyToken,
      messages: [{
        type: 'text',
        text: text
      }]
    })
  });

  if (response.getResponseCode() >= 400) {
    throw new Error(`LINE 回覆失敗：${response.getResponseCode()} ${response.getContentText()}`);
  }
}

function createJsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * 用於 GAS 編輯器中的快速測試，不需實際呼叫 LINE API。
 */
function testPayloadParsing() {
  const testJson = JSON.stringify({
    events: [{
      type: 'message',
      replyToken: '測試用 reply token',
      message: { type: 'text', text: '你好' }
    }]
  });

  const payload = JSON.parse(testJson);
  const message = payload.events[0].message;
  Logger.log(`機器人讀到：${message.text}`);
}
