import React from 'react'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <div className="logo-icon">🤖</div>
          <div>
            <h1>Airdrop Hunter Bot</h1>
            <p>AI-Powered by Xiaomi MiMo V2.5</p>
          </div>
        </div>
        <div className="status">
          <span className="status-dot"></span>
          <span>Active</span>
        </div>
      </header>

      <main className="main">
        <section className="hero">
          <h2>Autonomous Cryptocurrency Airdrop Claiming</h2>
          <p>Multi-chain AI agent powered by Xiaomi MiMo V2.5</p>
          <div className="cta-buttons">
            <a href="https://github.com/Djametcode/airdrop-hunter-bot" className="btn btn-primary">
              View on GitHub
            </a>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">5</div>
            <div className="stat-label">Airdrops Scanned</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">3</div>
            <div className="stat-label">Successful Claims</div>
          </div>
          <div className="stat-card highlight">
            <div className="stat-value">$1,644</div>
            <div className="stat-label">Net Profit</div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Airdrop Hunter Bot • Powered by Xiaomi MiMo</p>
      </footer>
    </div>
  )
}

export default App
