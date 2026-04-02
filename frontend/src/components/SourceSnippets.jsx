import React, { useState } from 'react';

const SourceSnippets = ({ sources }) => {
  const [expanded, setExpanded] = useState(false);

  if (!sources || sources.length === 0) return null;

  return (
    <div
      style={{
        marginTop: '0.6rem',
        borderRadius: 'var(--radius-sm)',
        overflow: 'hidden',
        border: '1px solid rgba(124, 58, 237, 0.2)',
        background: 'rgba(124, 58, 237, 0.05)',
      }}
    >
      {/* Toggle header */}
      <button
        onClick={() => setExpanded((p) => !p)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.4rem 0.75rem',
          background: 'transparent',
          color: 'var(--text-muted)',
          fontSize: '0.72rem',
          fontWeight: 600,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          borderBottom: expanded ? '1px solid rgba(124, 58, 237, 0.15)' : 'none',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="#9D5FF5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" stroke="#9D5FF5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          {sources.length} source{sources.length > 1 ? 's' : ''} used
        </span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          style={{
            transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease',
          }}
        >
          <polyline points="6 9 12 15 18 9" stroke="#8884A0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {/* Snippets list */}
      {expanded && (
        <div
          className="fade-in-up"
          style={{ padding: '0.5rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
        >
          {sources.map((snippet, i) => (
            <div
              key={i}
              style={{
                padding: '0.5rem 0.75rem',
                background: 'rgba(124, 58, 237, 0.07)',
                borderRadius: '6px',
                borderLeft: '2px solid #7C3AED',
              }}
            >
              <div
                style={{
                  fontSize: '0.65rem',
                  color: 'var(--primary-light)',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  marginBottom: '0.3rem',
                }}
              >
                Chunk {i + 1}
              </div>
              <p
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.55,
                  fontFamily: 'monospace',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                {snippet}
                {snippet.length >= 200 ? '…' : ''}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SourceSnippets;
