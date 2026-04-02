import React from 'react';

const Header = () => {
  return (
    <header
      style={{
        background: 'rgba(15, 15, 15, 0.95)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(124, 58, 237, 0.2)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 20px rgba(0,0,0,0.4)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
        }}
      >
        {/* Left: Logo + App name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* RByte.ai logo mark */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              background: 'linear-gradient(135deg, #7C3AED, #5B21B6)',
              borderRadius: '10px',
              boxShadow: '0 0 16px rgba(124, 58, 237, 0.4)',
              flexShrink: 0,
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div>
            {/* Brand name */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0' }}>
              <span
                style={{
                  fontWeight: 800,
                  fontSize: '1.2rem',
                  color: '#7C3AED',
                  letterSpacing: '-0.02em',
                }}
              >
                RByte
              </span>
              <span
                style={{
                  fontWeight: 800,
                  fontSize: '1.2rem',
                  color: '#F0F0F5',
                  letterSpacing: '-0.02em',
                }}
              >
                .ai
              </span>
            </div>
            {/* App subtitle */}
            <div
              style={{
                fontSize: '0.7rem',
                color: 'var(--text-muted)',
                fontWeight: 500,
                marginTop: '-2px',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}
            >
              SmartSupport AI
            </div>
          </div>
        </div>

        {/* Center: Tagline */}
        <div
          style={{
            fontSize: '0.78rem',
            color: 'var(--text-dim)',
            fontStyle: 'italic',
            letterSpacing: '0.04em',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'var(--primary)',
              animation: 'pulse 2s infinite',
              boxShadow: '0 0 8px var(--primary)',
            }}
          />
          Learn. Build. Deploy.
        </div>

        {/* Right: Status pill */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(16, 185, 129, 0.1)',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            borderRadius: '99px',
            padding: '0.3rem 0.85rem',
            fontSize: '0.73rem',
            fontWeight: 600,
            color: '#10B981',
            letterSpacing: '0.02em',
          }}
        >
          <span
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: '#10B981',
              display: 'inline-block',
              boxShadow: '0 0 6px #10B981',
            }}
          />
          RAG Online
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.3; }
        }
      `}</style>
    </header>
  );
};

export default Header;
