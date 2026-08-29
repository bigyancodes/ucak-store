// Run with: node --test tests/*.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { clampQuantity, buildOrderMessage, whatsappUrl } = require('../js/order.js');

const dictionary = {
  orderGreeting: 'Hello UCAK Store, I would like to order:',
  orderLineProduct: 'Product',
  orderLineQuantity: 'Quantity',
  orderUnit: 'packs',
  orderLineName: 'Name',
  orderLineCity: 'Delivery city',
  orderLineNote: 'Note',
  orderClosing: 'Please let me know the total price and shipping cost. Thank you!',
  curlyKemplang: 'Curly Kemplang'
};
const t = (key) => dictionary[key] ?? key;

test('clampQuantity keeps whole numbers between 1 and 999', () => {
  assert.equal(clampQuantity(3), 3);
  assert.equal(clampQuantity('12'), 12);
  assert.equal(clampQuantity(2.6), 3);
  assert.equal(clampQuantity(0), 1);
  assert.equal(clampQuantity(-5), 1);
  assert.equal(clampQuantity(5000), 999);
  assert.equal(clampQuantity('abc'), 1);
  assert.equal(clampQuantity(undefined), 1);
});

test('buildOrderMessage lists every detail in order', () => {
  const message = buildOrderMessage(
    { product: 'curlyKemplang', quantity: 3, name: ' Budi ', city: 'Jakarta', note: 'Deliver on Monday' },
    t
  );
  assert.equal(message, [
    'Hello UCAK Store, I would like to order:',
    '- Product: Curly Kemplang',
    '- Quantity: 3 packs',
    '- Name: Budi',
    '- Delivery city: Jakarta',
    '- Note: Deliver on Monday',
    '',
    'Please let me know the total price and shipping cost. Thank you!'
  ].join('\n'));
});

test('buildOrderMessage leaves out an empty note and fixes bad quantities', () => {
  const message = buildOrderMessage({ product: 'curlyKemplang', quantity: -2, name: 'Sari', city: 'Medan', note: '   ' }, t);
  assert.ok(!message.includes('Note:'));
  assert.ok(message.includes('- Quantity: 1 packs'));
});

test('whatsappUrl strips formatting from the number and encodes the text', () => {
  assert.equal(
    whatsappUrl('+62 812-7358-5117', 'Halo & hi\nline'),
    'https://wa.me/6281273585117?text=Halo%20%26%20hi%0Aline'
  );
});
