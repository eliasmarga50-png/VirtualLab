import { useI18n } from '../../i18n/I18nContext';
import type { SupportedLanguage } from '../../i18n/types';

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useI18n();

  return (
    <label className="a11y-toolbar">
      <span>{t.languageLabel}</span>
      <select
        aria-label={t.languageLabel}
        className="a11y-select"
        value={language}
        onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
      >
        <option value="en">English</option>
        <option value="am">አማርኛ (Amharic)</option>
        <option value="om">Afaan Oromoo</option>
      </select>
    </label>
  );
}
