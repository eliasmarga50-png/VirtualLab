import { VIRTUALLAB_VERSION } from '@virtuallab/shared';
import { useEffect, useState } from 'react';
import './App.css';
import { AccessibilityToolbar } from './components/accessibility/AccessibilityToolbar';
import { SkipLink } from './components/accessibility/SkipLink';
import { HookesLawExperiment } from './components/experiments/HookesLawExperiment';
import { OhmsLawExperiment } from './components/experiments/OhmsLawExperiment';
import { SimplePendulumExperiment } from './components/experiments/SimplePendulumExperiment';
import { ExperimentNav } from './components/navigation/ExperimentNav';
import { DEFAULT_EXPERIMENT_ID } from './experiments/registry';
import type { ExperimentId } from './experiments/types';
import { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
import { I18nProvider, useI18n } from './i18n/I18nContext';

function renderActiveExperiment(experimentId: ExperimentId, reducedMotion: boolean) {
  switch (experimentId) {
    case 'ohms-law':
      return <OhmsLawExperiment reducedMotion={reducedMotion} />;
    case 'simple-pendulum':
      return <SimplePendulumExperiment reducedMotion={reducedMotion} />;
    case 'hookes-law':
      return <HookesLawExperiment reducedMotion={reducedMotion} />;
  }
}

function AppShell() {
  const osReducedMotion = usePrefersReducedMotion();
  const [manualReducedMotion, setManualReducedMotion] = useState<boolean | null>(null);
  const [activeExperimentId, setActiveExperimentId] = useState<ExperimentId>(DEFAULT_EXPERIMENT_ID);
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
        <ExperimentNav
          activeExperimentId={activeExperimentId}
          onSelectExperiment={setActiveExperimentId}
        />
        {renderActiveExperiment(activeExperimentId, reducedMotion)}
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
