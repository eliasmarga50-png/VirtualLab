import { useI18n } from '../../i18n/I18nContext';
import { LanguageSwitcher } from './LanguageSwitcher';

export interface AccessibilityToolbarProps {
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export function AccessibilityToolbar({
  reducedMotion,
  onToggleReducedMotion,
}: AccessibilityToolbarProps) {
  const { t } = useI18n();

  return (
    <div className="a11y-toolbar" aria-label="Accessibility and language settings">
      <LanguageSwitcher />
      <button
        type="button"
        className={`control-btn ${reducedMotion ? 'control-btn-active' : ''}`}
        aria-pressed={reducedMotion}
        onClick={onToggleReducedMotion}
      >
        {t.reducedMotionLabel}: {reducedMotion ? t.reducedMotionOn : t.reducedMotionOff}
      </button>
    </div>
  );
}
