// webhook-handler.js — Handle inbound WhatsApp messages and delivery events
// Set your webhook URL in the Tekhook Dashboard → WhatsApp → Webhooks
// Docs: https://tekhook.co

require('dotenv').config();
const express = require('express');
const crypto = require('crypto');
const { TekHook } = require('./tekhook');

const app = express();
app.use(express.json());
const client = new TekHook(process.env.TEKHOOK_API_KEY);

// Verify webhook signatures (recommended in production)
function verifySignature(req) {
  const sig = req.headers['x-tekhook-signature'];
  const expected = crypto
    .createHmac('sha256', process.env.TEKHOOK_WEBHOOK_SECRET || '')
    .update(JSON.stringify(req.body))
    .digest('hex');
  return sig === expected;
}

// GET /webhook — Tekhook verification handshake
app.get('/webhook', (req, res) => {
  const { 'hub.challenge': challenge, 'hub.verify_token': token } = req.query;
  if (token === process.env.TEKHOOK_WEBHOOK_SECRET) {
    console.log('✅ Webhook verified');
    res.send(challenge);
  } else {
    res.sendStatus(403);
  }
});

// POST /webhook — Inbound messages and status updates
app.post('/webhook', async (req, res) => {
  res.sendStatus(200); // Respond immediately to avoid timeout

  const { type, from, text, button_reply } = req.body;

  if (type === 'text') {
    const msg = text.body.trim().toLowerCase();
    console.log(`📩 Text from ${from}: "${text.body}"`);

    if (msg === 'track') {
      await client.whatsapp.sendText({
        to: from,
        message: '📦 Your order is out for delivery! Expected by 6 PM today. Live track: https://tekhook.co/live/XYZ',
      });
    } else if (msg === 'help') {
      await client.whatsapp.sendText({
        to: from,
        message: 'Hi! I can help with:\n\n• *track* — Get delivery status\n• *cancel* — Cancel your order\n\nOr speak to an agent: https://wa.me/971585767831',
      });
    }
  }

  if (type === 'button_reply') {
    console.log(`🖱 Button tap from ${from}: "${button_reply.title}"`);

    if (button_reply.title.includes('Track')) {
      await client.whatsapp.sendText({ to: from, message: '📦 Your package is on its way! FedEx 789456123XXX' });
    } else if (button_reply.title.includes('Support')) {
      await client.whatsapp.sendText({ to: from, message: '📞 Connecting you with our support team. We\'ll reply within 5 minutes.' });
    }
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 WhatsApp webhook listening on port ${PORT}`);
  console.log(`   Webhook URL: POST http://localhost:${PORT}/webhook`);
  console.log(`   Tip: Use ngrok → ngrok http ${PORT}`);
});
