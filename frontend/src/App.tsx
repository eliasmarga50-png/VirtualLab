import { VIRTUALLAB_VERSION } from '@virtuallab/shared';
import './App.css';
import { OhmsLawCircuitBench } from './components/circuit/OhmsLawCircuitBench';

export function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-brand">
          <h1>VirtualLab</h1>
          <span className="app-subtitle">Ohm&apos;s Law Virtual Physics Laboratory</span>
        </div>
        <span className="app-subtitle">v{VIRTUALLAB_VERSION}</span>
      </header>

      <main className="app-main">
        <OhmsLawCircuitBench />
      </main>
    </div>
  );
}

export default App;
