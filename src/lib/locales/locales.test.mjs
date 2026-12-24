// Run with: npm run test:i18n  (Node 22+ strips the TypeScript types natively)
import test from 'node:test';
import assert from 'node:assert/strict';
import { en } from './en.ts';
import { sw } from './sw.ts';
import { ar } from './ar.ts';
import { zh } from './zh.ts';
import { fr } from './fr.ts';
import { ru } from './ru.ts';
import { es } from './es.ts';
import { de } from './de.ts';

const locales = { sw, ar, zh, fr, ru, es, de };

test('every locale defines exactly the English keys with non-empty text', () => {
  const keys = Object.keys(en).sort();
  for (const [code, messages] of Object.entries(locales)) {
    assert.deepEqual(Object.keys(messages).sort(), keys, `${code} keys differ from en`);
    for (const [k, v] of Object.entries(messages)) assert.ok(v.trim(), `${code}.${k} is empty`);
  }
});

test('translations are not just copies of English', () => {
  for (const [code, messages] of Object.entries(locales)) {
    assert.notEqual(messages['nav.signIn'], en['nav.signIn'], `${code} nav.signIn untranslated`);
  }
});

test('Arabic uses Arabic script', () => {
  assert.match(ar['nav.signIn'], /[\u0600-\u06FF]/);
});
