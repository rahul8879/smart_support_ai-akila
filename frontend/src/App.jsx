import React, { useState } from 'react';
import './index.css';

import Header from './components/Header';
import UploadSection from './components/UploadSection';
import ChatWindow from './components/ChatWindow';

function App() {
  // Tracks whether at least one document has been ingested
  const [docsLoaded, setDocsLoaded] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />

      <main className="main-content">
        {/* Left column — upload */}
        <aside>
          <UploadSection onIngestSuccess={() => setDocsLoaded(true)} />
        </aside>

        {/* Right column — chat */}
        <section>
          <ChatWindow docsLoaded={docsLoaded} />
        </section>
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: '1px solid rgba(255,255,255,0.06)',
          padding: '1.25rem 1.5rem',
          textAlign: 'center',
          fontSize: '0.8rem',
          color: 'var(--text-dim)',
          background: 'var(--bg-secondary)',
          letterSpacing: '0.01em',
        }}
      >
        Powered by&nbsp;
        <span style={{ color: 'var(--primary-light)', fontWeight: 600 }}>RByte.ai</span>
        &nbsp;|&nbsp;Built with&nbsp;
        <span style={{ color: 'var(--text-muted)' }}>LangChain + OpenAI</span>
      </footer>
    </div>
  );
}

export default App;
