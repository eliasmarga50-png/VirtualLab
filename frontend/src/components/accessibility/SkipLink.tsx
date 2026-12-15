import { useI18n } from '../../i18n/I18nContext';

export function SkipLink() {
  const { t } = useI18n();

  return (
    <a href="#main-lab-content" className="skip-link">
      {t.skipToLab}
    </a>
  );
}
