// order-update-flow.js — Send a rich WhatsApp order confirmation with interactive buttons
// Docs: https://tekhook.co

require('dotenv').config();
const { TekHook } = require('./tekhook');

const client = new TekHook(process.env.TEKHOOK_API_KEY);

async function sendOrderConfirmation({ customerPhone, orderId, total, trackingNumber, deliveryWindow }) {
  console.log(`📤 Sending WhatsApp order update to ${customerPhone}...`);

  // Step 1: Send image + caption
  await client.whatsapp.sendMedia({
    to: customerPhone,
    type: 'image',
    url: 'https://tekhook.co/images/order-confirmed.png',
    caption:
      `Hi! 👋 Great news — your order *#${orderId}* has been shipped!\n\n` +
      `💰 Total: $${total}\n` +
      `📦 Tracking: ${trackingNumber}\n` +
      `🗓 Delivery: ${deliveryWindow}`,
  });

  // Step 2: Follow up with action buttons
  await client.whatsapp.sendInteractive({
    to: customerPhone,
    body: 'What would you like to do?',
    buttons: ['🔍 Track Package', '📞 Contact Support', '❌ Cancel Order'],
  });

  console.log(`✅ Order update sent to ${customerPhone}`);
}

// --- Run ---
sendOrderConfirmation({
  customerPhone: '+971585767831',
  orderId: 'TK-12345',
  total: '149.99',
  trackingNumber: 'FedEx 789456123XXX',
  deliveryWindow: 'Dec 15–17',
}).catch((err) => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
