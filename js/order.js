/*
 * Order helpers shared by the page script and the automated tests.
 * Pure functions only: no DOM access, so they can be tested in Node.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.UCAKOrder = api;
}(typeof self !== 'undefined' ? self : this, () => {
  'use strict';

  const MIN_QUANTITY = 1;
  const MAX_QUANTITY = 999;

  /** Turns any input into a whole number of packs between 1 and 999. */
  function clampQuantity(value) {
    const number = Math.round(Number(value));
    if (!Number.isFinite(number) || number < MIN_QUANTITY) return MIN_QUANTITY;
    return Math.min(number, MAX_QUANTITY);
  }

  /**
   * Builds the WhatsApp order message.
   * @param {{product: string, quantity: number, name: string, city: string, note?: string}} data
   *   `product` is a translation key such as "curlyKemplang".
   * @param {(key: string) => string} t  Translation lookup for the current language.
   */
  function buildOrderMessage(data, t) {
    const lines = [
      t('orderGreeting'),
      `- ${t('orderLineProduct')}: ${t(data.product)}`,
      `- ${t('orderLineQuantity')}: ${clampQuantity(data.quantity)} ${t('orderUnit')}`,
      `- ${t('orderLineName')}: ${String(data.name).trim()}`,
      `- ${t('orderLineCity')}: ${String(data.city).trim()}`
    ];
    const note = data.note ? String(data.note).trim() : '';
    if (note) lines.push(`- ${t('orderLineNote')}: ${note}`);
    lines.push('', t('orderClosing'));
    return lines.join('\n');
  }

  /** Full wa.me link for a phone number (digits only, with country code). */
  function whatsappUrl(number, message) {
    const digits = String(number).replace(/\D/g, '');
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }

  return { MIN_QUANTITY, MAX_QUANTITY, clampQuantity, buildOrderMessage, whatsappUrl };
}));
