import { VIRTUALLAB_VERSION } from '@virtuallab/shared';
import { useEffect, useState } from 'react';
import './App.css';
import { AccessibilityToolbar } from './components/accessibility/AccessibilityToolbar';
import { SkipLink } from './components/accessibility/SkipLink';
import { OhmsLawCircuitBench } from './components/circuit/OhmsLawCircuitBench';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { I18nProvider, useI18n } from './i18n/I18nContext';

function AppShell() {
  const osReducedMotion = usePrefersReducedMotion();
  const [manualReducedMotion, setManualReducedMotion] = useState<boolean | null>(null);
  const reducedMotion = manualReducedMotion ?? osReducedMotion;
  const { t } = useI18n();

  useEffect(() => {
    document.documentElement.setAttribute('data-reduced-motion', String(reducedMotion));
  }, [reducedMotion]);

  return (
    <div className="app-shell">
      <SkipLink />
      <header className="app-header">
        <div className="app-brand">
          <h1>VirtualLab</h1>
          <span className="app-subtitle">{t.appSubtitle}</span>
          <span className="app-subtitle">v{VIRTUALLAB_VERSION}</span>
        </div>

        <AccessibilityToolbar
          reducedMotion={reducedMotion}
          onToggleReducedMotion={() => setManualReducedMotion((prev) => !(prev ?? osReducedMotion))}
        />
      </header>

      <main id="main-lab-content" className="app-main" tabIndex={-1}>
        <OhmsLawCircuitBench reducedMotionOverride={reducedMotion} />
      </main>
    </div>
  );
}

export function App() {
  return (
    <I18nProvider>
      <AppShell />
    </I18nProvider>
  );
}

export default App;
