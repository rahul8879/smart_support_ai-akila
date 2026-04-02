import React, { useState, useRef, useCallback } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const UploadSection = ({ onIngestSuccess }) => {
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success'|'error', message: '' }
  const [uploadHistory, setUploadHistory] = useState([]);
  const fileInputRef = useRef(null);

  const handleFile = useCallback(async (file) => {
    if (!file) return;

    const ext = file.name.split('.').pop().toLowerCase();
    if (!['txt', 'pdf'].includes(ext)) {
      setStatus({ type: 'error', message: `"${file.name}" is not supported. Upload .txt or .pdf files.` });
      return;
    }

    setUploading(true);
    setStatus(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const { data } = await axios.post(`${API_BASE}/ingest`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const msg = `${file.name} — ${data.chunks_created} chunks indexed`;
      setStatus({ type: 'success', message: msg });
      setUploadHistory((prev) => [
        { name: file.name, chunks: data.chunks_created, ts: new Date().toLocaleTimeString() },
        ...prev.slice(0, 4),
      ]);
      if (onIngestSuccess) onIngestSuccess();
    } catch (err) {
      const detail = err?.response?.data?.detail || 'Upload failed. Please try again.';
      setStatus({ type: 'error', message: detail });
    } finally {
      setUploading(false);
    }
  }, [onIngestSuccess]);

  // Drag handlers
  const onDragOver = (e) => { e.preventDefault(); setDragOver(true); };
  const onDragLeave = () => setDragOver(false);
  const onDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  const onFileChange = (e) => {
    handleFile(e.target.files?.[0]);
    e.target.value = '';
  };

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Section header */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '8px',
              background: 'rgba(124, 58, 237, 0.15)',
              border: '1px solid rgba(124, 58, 237, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="#9D5FF5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <polyline points="17 8 12 3 7 8" stroke="#9D5FF5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <line x1="12" y1="3" x2="12" y2="15" stroke="#9D5FF5" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <h2 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text)' }}>
            Knowledge Base
          </h2>
        </div>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
          Upload .txt or .pdf files to train the assistant
        </p>
      </div>

      {/* Drop zone */}
      <div
        onClick={() => !uploading && fileInputRef.current.click()}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        style={{
          border: `2px dashed ${dragOver ? '#7C3AED' : 'rgba(124, 58, 237, 0.25)'}`,
          borderRadius: 'var(--radius)',
          background: dragOver ? 'rgba(124, 58, 237, 0.08)' : 'rgba(124, 58, 237, 0.03)',
          padding: '2rem 1rem',
          textAlign: 'center',
          cursor: uploading ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s ease',
          transform: dragOver ? 'scale(1.01)' : 'scale(1)',
        }}
      >
        {uploading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
            <div className="spinner" style={{ width: '28px', height: '28px', borderWidth: '3px', borderTopColor: '#7C3AED', borderColor: 'rgba(124,58,237,0.2)' }} />
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Indexing document…
            </p>
          </div>
        ) : (
          <>
            <div
              style={{
                width: '48px',
                height: '48px',
                margin: '0 auto 0.85rem',
                background: 'rgba(124, 58, 237, 0.12)',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid rgba(124, 58, 237, 0.2)',
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#9D5FF5" strokeWidth="1.5" strokeLinejoin="round"/>
                <polyline points="14 2 14 8 20 8" stroke="#9D5FF5" strokeWidth="1.5" strokeLinejoin="round"/>
                <line x1="12" y1="18" x2="12" y2="12" stroke="#9D5FF5" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="9" y1="15" x2="15" y2="15" stroke="#9D5FF5" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text)', marginBottom: '0.3rem' }}>
              Drop file here
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              or <span style={{ color: 'var(--primary-light)', fontWeight: 600 }}>browse to upload</span>
            </p>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
              Supports .txt and .pdf
            </p>
          </>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.pdf"
        style={{ display: 'none' }}
        onChange={onFileChange}
      />

      {/* Status message */}
      {status && (
        <div
          className="fade-in-up"
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.5rem',
            padding: '0.75rem 1rem',
            borderRadius: 'var(--radius-sm)',
            background: status.type === 'success'
              ? 'rgba(16, 185, 129, 0.1)'
              : 'rgba(239, 68, 68, 0.1)',
            border: `1px solid ${status.type === 'success' ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`,
          }}
        >
          <span style={{ fontSize: '1rem', flexShrink: 0 }}>
            {status.type === 'success' ? '✅' : '❌'}
          </span>
          <p
            style={{
              fontSize: '0.8rem',
              color: status.type === 'success' ? '#10B981' : '#EF4444',
              fontWeight: 500,
              lineHeight: 1.4,
            }}
          >
            {status.message}
          </p>
        </div>
      )}

      {/* Upload history */}
      {uploadHistory.length > 0 && (
        <div>
          <p
            style={{
              fontSize: '0.73rem',
              color: 'var(--text-dim)',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: '0.6rem',
            }}
          >
            Indexed Documents
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {uploadHistory.map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.5rem 0.75rem',
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', overflow: 'hidden' }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="#9D5FF5" strokeWidth="2" strokeLinejoin="round"/>
                  </svg>
                  <span
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--text-muted)',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      maxWidth: '140px',
                    }}
                  >
                    {item.name}
                  </span>
                </div>
                <span className="badge badge-purple">{item.chunks} chunks</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadSection;
