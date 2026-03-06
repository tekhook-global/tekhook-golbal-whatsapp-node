# 🟢 Tekhook WhatsApp Business API — Node.js Quickstart

![Tekhook](https://img.shields.io/badge/Tekhook-WhatsApp%20API-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-green?style=for-the-badge&logo=node.js)
![License: MIT](https://img.shields.io/badge/License-MIT-lightgrey?style=for-the-badge)

> Production-ready Node.js examples for the [Tekhook WhatsApp Business API](https://tekhook.co) — send rich media, template messages, handle replies, and build chatbots.

---

## What's in This Repo

| File | What it does |
|------|--------------|
| `send-template.js` | Send an approved WhatsApp template (OTP, order update, promo) |
| `send-rich-media.js` | Send images, PDFs, and video with a caption |
| `order-update-flow.js` | Full order tracking flow with action buttons |
| `webhook-handler.js` | Express server to receive inbound messages and status updates |

---

## Prerequisites

- Tekhook account with **WhatsApp Business API** enabled → [tekhook.co](https://tekhook.co)
- A verified WhatsApp Business number
- An approved message template (for outbound messages to new users)
- Node.js 18+

---

## ⚡ Quick Start

```bash
git clone https://github.com/tekhook/tekhook-whatsapp-node.git
cd tekhook-whatsapp-node
npm install
cp .env.example .env    # fill in your keys
node send-template.js
```

---

## Environment Variables

```env
TEKHOOK_API_KEY=your_api_key_here
TEKHOOK_WHATSAPP_NUMBER=+971585767831   # your verified business number
TEKHOOK_WEBHOOK_SECRET=your_webhook_secret
PORT=3000
```

---

## Examples

### Send a Template Message

```js
await client.whatsapp.sendTemplate({
  to: '+919876543210',
  template: 'otp_verification',
  language: 'en',
  components: [
    {
      type: 'body',
      parameters: [{ type: 'text', text: '847392' }],
    },
  ],
});
```

### Send a Rich Media Message

```js
await client.whatsapp.sendMedia({
  to: '+919876543210',
  type: 'image',
  url: 'https://tekhook.co/images/order-confirmed.png',
  caption: '✅ Your order #TK-12345 is confirmed and on its way!',
});
```

### Handle Inbound Messages (Webhook)

```js
app.post('/webhook', (req, res) => {
  const { from, type, text } = req.body;

  if (type === 'text' && text.body.toLowerCase() === 'track') {
    // Send order tracking info back to the user
    client.whatsapp.sendText({ to: from, message: '📦 Your order is out for delivery!' });
  }

  res.sendStatus(200);
});
```

---

## Full Order Update Flow

The `order-update-flow.js` example demonstrates a complete flow:

1. Customer places order → send WhatsApp confirmation with buttons
2. Customer taps **"Track Order"** → reply with live status
3. Customer taps **"Contact Support"** → hand off to agent

```
┌─────────────────────────────────────┐
│  TekHook ✓ Verified Business        │
│                                     │
│  Hi Sarah 👋 Order #TK-12345        │
│  confirmed! Total: $149.99          │
│                                     │
│  📦 FedEx: 789456123XXX             │
│  🗓 Delivery: Dec 15-17             │
│                                     │
│  [🔍 Track Package] [📞 Support]    │
└─────────────────────────────────────┘
```

---

## Folder Structure

```
tekhook-whatsapp-node/
├── tekhook.js              # API wrapper
├── send-template.js
├── send-rich-media.js
├── order-update-flow.js
├── webhook-handler.js
├── package.json
├── .env.example
└── README.md
```

---

## More Quickstarts

- 📱 [tekhook-sms-quickstart](https://github.com/tekhook/tekhook-sms-quickstart)
- 💬 [tekhook-rcs-examples](https://github.com/tekhook/tekhook-rcs-examples)
- 📧 [tekhook-email-quickstart](https://github.com/tekhook/tekhook-email-quickstart)
- 🔐 [tekhook-verify-quickstart](https://github.com/tekhook/tekhook-verify-quickstart)

---

> Built with ❤️ by [Tekhook](https://tekhook.co) · [WhatsApp Us](https://wa.me/971585767831) · [Open an Issue](https://github.com/tekhook/tekhook-whatsapp-node/issues)
