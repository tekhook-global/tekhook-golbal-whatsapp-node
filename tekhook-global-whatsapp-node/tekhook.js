// tekhook.js — Tekhook WhatsApp API wrapper
// Docs: https://tekhook.co

const BASE_URL = 'https://api.tekhook.co/v1';

class WhatsAppClient {
  constructor(apiKey) {
    this.apiKey = apiKey;
  }

  #headers() {
    return {
      Authorization: `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json',
    };
  }

  async sendTemplate({ to, template, language = 'en', components = [] }) {
    const res = await fetch(`${BASE_URL}/whatsapp/send-template`, {
      method: 'POST',
      headers: this.#headers(),
      body: JSON.stringify({ to, template, language, components }),
    });
    if (!res.ok) throw new Error(`Tekhook API: ${(await res.json()).message}`);
    return res.json();
  }

  async sendText({ to, message }) {
    const res = await fetch(`${BASE_URL}/whatsapp/send`, {
      method: 'POST',
      headers: this.#headers(),
      body: JSON.stringify({ to, type: 'text', text: { body: message } }),
    });
    if (!res.ok) throw new Error(`Tekhook API: ${(await res.json()).message}`);
    return res.json();
  }

  async sendMedia({ to, type, url, caption }) {
    const res = await fetch(`${BASE_URL}/whatsapp/send`, {
      method: 'POST',
      headers: this.#headers(),
      body: JSON.stringify({ to, type, [type]: { link: url, caption } }),
    });
    if (!res.ok) throw new Error(`Tekhook API: ${(await res.json()).message}`);
    return res.json();
  }

  async sendInteractive({ to, body, buttons }) {
    const res = await fetch(`${BASE_URL}/whatsapp/send`, {
      method: 'POST',
      headers: this.#headers(),
      body: JSON.stringify({
        to,
        type: 'interactive',
        interactive: {
          type: 'button',
          body: { text: body },
          action: {
            buttons: buttons.map((b, i) => ({
              type: 'reply',
              reply: { id: `btn_${i}`, title: b },
            })),
          },
        },
      }),
    });
    if (!res.ok) throw new Error(`Tekhook API: ${(await res.json()).message}`);
    return res.json();
  }
}

class TekHook {
  constructor(apiKey) {
    if (!apiKey) throw new Error('TEKHOOK_API_KEY is required');
    this.whatsapp = new WhatsAppClient(apiKey);
  }
}

module.exports = { TekHook };
