import PeriodicTable from './components/periodic-table/PeriodicTable'
import ElementDetails from './components/periodic-table/ElementDetails'
import AtomWorkspace from './components/atom-viewer/AtomWorkspace'

import './App.css'

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <div>
          <div className="eyebrow brand-label">
            COMPUTATIONAL SCIENCE LABORATORY
          </div>

          <h1>ATOMICA</h1>

          <p>Interactive Atomic &amp; Quantum Laboratory</p>
        </div>

        <div className="header-status">
          <span className="online-dot" />
          <span>System initialized</span>
          <small>v0.1.0 · DEVELOPMENT</small>
        </div>
      </header>

      <PeriodicTable />

      <div className="laboratory-grid">
        <ElementDetails />
        <AtomWorkspace />
      </div>

      <footer className="app-footer">
        <span>ATOMICA / OPEN SOURCE SCIENTIFIC SOFTWARE</span>

        <a
          href={`${import.meta.env.BASE_URL}DATA_SOURCES.md`}
          target="_blank"
          rel="noreferrer"
        >
          Scientific sources
        </a>

        <span>v0.1.0</span>
      </footer>
    </main>
  )
}

export default App
