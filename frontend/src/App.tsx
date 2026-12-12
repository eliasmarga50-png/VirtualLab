import { VIRTUALLAB_VERSION } from '@virtuallab/shared';
import './App.css';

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
        <section className="lab-placeholder" aria-label="Laboratory workspace">
          <h2>Ohm&apos;s Law Experiment Workspace</h2>
          <p>
            Interactive circuit canvas, controls, instruments, and data analysis will be assembled
            here.
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
