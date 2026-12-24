import { useEffect } from 'react';
import { useI18n } from '../lib/i18n';
import type { LangCode } from '../lib/locales';

/** Maps our codes to Google's (Simplified Chinese = zh-CN). */
const GOOGLE_CODE: Record<LangCode, string> = {
  en: 'en', sw: 'sw', ar: 'ar', zh: 'zh-CN', fr: 'fr', ru: 'ru', es: 'es', de: 'de',
};
const INCLUDED = Object.values(GOOGLE_CODE).filter((c) => c !== 'en').join(',');

type GoogleWindow = Window & {
  google?: { translate?: { TranslateElement: new (o: object, id: string) => unknown } };
  __gtInit?: () => void;
};

let loading: Promise<void> | null = null;

/** React and Google both rewrite text nodes; this stops React crashing when Google has wrapped them. */
function patchDomForTranslator() {
  const proto = Node.prototype as Node & { __gtPatched?: boolean };
  if (proto.__gtPatched) return;
  proto.__gtPatched = true;
  const remove = proto.removeChild;
  proto.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return remove.call(this, child) as T;
  };
  const insert = proto.insertBefore;
  proto.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return node;
    return insert.call(this, node, ref) as T;
  };
}

/** Loaded only after the visitor picks a non-English language: page text is then sent to Google Translate. */
function loadWidget(): Promise<void> {
  loading ??= new Promise((resolve) => {
    patchDomForTranslator();
    const w = window as GoogleWindow;
    w.__gtInit = () => {
      new w.google!.translate!.TranslateElement(
        { pageLanguage: 'en', includedLanguages: INCLUDED, autoDisplay: false },
        'google_translate_element',
      );
      resolve();
    };
    const s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=__gtInit';
    s.async = true;
    document.head.appendChild(s);
  });
  return loading;
}

function setCombo(code: string) {
  const combo = document.querySelector<HTMLSelectElement>('select.goog-te-combo');
  if (!combo || !Array.from(combo.options).some((o) => o.value === code)) return false;
  combo.value = code;
  combo.dispatchEvent(new Event('change'));
  return true;
}

/** Whole-page machine translation for the public site (PRD §6, "machine translation"). */
export function PageTranslator() {
  const { lang } = useI18n();

  useEffect(() => {
    if (lang === 'en') {
      // Only needed if the widget was used earlier: restore the original text.
      if (document.cookie.includes('googtrans=')) {
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
        if (document.documentElement.classList.contains('translated-ltr') || document.documentElement.classList.contains('translated-rtl')) {
          window.location.reload();
        }
      }
      return;
    }
    let cancelled = false;
    void loadWidget().then(() => {
      // The combo is injected a moment after the widget initialises.
      let tries = 0;
      const timer = window.setInterval(() => {
        if (cancelled || setCombo(GOOGLE_CODE[lang]) || ++tries > 40) window.clearInterval(timer);
      }, 150);
    });
    return () => {
      cancelled = true;
    };
  }, [lang]);


  // Leaving the public site (e.g. into the signed-in app): drop any translation so private pages are never sent to Google.
  useEffect(
    () => () => {
      const html = document.documentElement.classList;
      if (html.contains('translated-ltr') || html.contains('translated-rtl')) {
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
        window.location.reload();
      }
    },
    [],
  );
  // translate="no": the widget needs a mount point, but it must stay invisible.
  return <div id="google_translate_element" className="gt-mount" translate="no" aria-hidden="true" />;
}
