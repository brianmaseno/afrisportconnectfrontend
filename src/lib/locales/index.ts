import { en, type Messages } from './en';
import { sw } from './sw';
import { ar } from './ar';
import { zh } from './zh';
import { fr } from './fr';
import { ru } from './ru';
import { es } from './es';
import { de } from './de';

/** Interface languages (PRD §6). Simplified Chinese is the initial Chinese variant. */
export const LANGUAGES = [
  { code: 'en', name: 'English', dir: 'ltr', bcp47: 'en' },
  { code: 'sw', name: 'Kiswahili', dir: 'ltr', bcp47: 'sw' },
  { code: 'ar', name: 'العربية', dir: 'rtl', bcp47: 'ar' },
  { code: 'zh', name: '简体中文', dir: 'ltr', bcp47: 'zh-Hans' },
  { code: 'fr', name: 'Français', dir: 'ltr', bcp47: 'fr' },
  { code: 'ru', name: 'Русский', dir: 'ltr', bcp47: 'ru' },
  { code: 'es', name: 'Español', dir: 'ltr', bcp47: 'es' },
  { code: 'de', name: 'Deutsch', dir: 'ltr', bcp47: 'de' },
] as const;

export type LangCode = (typeof LANGUAGES)[number]['code'];

export const MESSAGES: Record<LangCode, Messages> = { en: en as Messages, sw, ar, zh, fr, ru, es, de };

export function isLangCode(v: string | null | undefined): v is LangCode {
  return LANGUAGES.some((l) => l.code === v);
}
