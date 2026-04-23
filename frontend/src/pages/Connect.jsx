import { useState } from 'react';

const SAMPLES = [
  'https://github.com/pallets/flask',
  'https://github.com/psf/requests',
  'https://github.com/django/django',
];

export default function Connect({ onAnalyze, loading, error }) {
  const [url, setUrl] = useState('');

  return (
    <div style={{ maxWidth: 580, margin: '60px auto' }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 8 }}>
        Analyze technical debt
      </h1>
      <p style={{ color: 'var(--muted2)', fontSize: 14, marginBottom: 32 }}>
        Paste any public GitHub repository URL. We'll extract commit history, measure complexity, and score every module using ML.
      </p>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border2)', borderRadius: 12, padding: 24 }}>
        <label style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Repository URL
        </label>
        <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
          <input
            value={url}
            onChange={e => setUrl(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && onAnalyze(url)}
            placeholder="https://github.com/org/repo"
            style={{
              flex: 1, padding: '10px 14px', background: 'var(--surface2)',
              border: '1px solid var(--border2)', borderRadius: 8,
              color: 'var(--text)', fontSize: 14, outline: 'none'
            }}
          />
          <button
            onClick={() => onAnalyze(url)}
            disabled={loading || !url.trim()}
            style={{
              padding: '10px 20px', borderRadius: 8, border: 'none',
              background: loading ? 'var(--surface2)' : 'var(--accent)',
              color: 'white', fontSize: 13, fontWeight: 600,
              opacity: !url.trim() ? 0.5 : 1, transition: 'opacity 0.15s'
            }}
          >
            {loading ? 'Analyzing…' : 'Run Analysis'}
          </button>
        </div>
        {error && (
          <div style={{ marginTop: 12, padding: '10px 14px', background: 'rgba(248,113,113,0.1)', borderRadius: 8, fontSize: 13, color: 'var(--danger)' }}>
            {error}
          </div>
        )}
        {loading && (
          <div style={{ marginTop: 12, padding: '10px 14px', background: 'rgba(124,106,247,0.1)', borderRadius: 8, fontSize: 13, color: 'var(--accent)' }}>
            Cloning repo and analyzing... this takes 30–60 seconds ⏳
          </div>
        )}
        <div style={{ marginTop: 20, borderTop: '1px solid var(--border)', paddingTop: 16 }}>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 10 }}>Try a sample repo</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {SAMPLES.map(s => (
              <button key={s} onClick={() => setUrl(s)} style={{
                textAlign: 'left', padding: '7px 12px', background: 'var(--surface2)',
                border: '1px solid var(--border)', borderRadius: 7,
                color: 'var(--muted2)', fontSize: 12, fontFamily: 'monospace'
              }}>{s}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}