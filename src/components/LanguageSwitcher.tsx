import { useI18n } from '../lib/i18n';
import { LANGUAGES, isLangCode } from '../lib/locales';

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useI18n();
  return (
    <label className={`lang-switch ${className}`.trim()} translate="no">
      <span className="sr-only">{t('lang.label')}</span>
      <select value={lang} onChange={(e) => isLangCode(e.target.value) && setLang(e.target.value)} aria-label={t('lang.label')}>
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code} lang={l.bcp47}>
            {l.name}
          </option>
        ))}
      </select>
    </label>
  );
}
