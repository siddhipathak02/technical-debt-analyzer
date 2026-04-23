import { useState } from 'react';

const BADGE = {
  high: { bg: 'rgba(248,113,113,0.15)', color: '#f87171' },
  medium: { bg: 'rgba(251,191,36,0.15)', color: '#fbbf24' },
  low: { bg: 'rgba(52,211,153,0.15)', color: '#34d399' }
};

export default function Modules({ data }) {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('score');

  if (!data) return (
    <div style={{ color: 'var(--muted)', fontSize: 14, marginTop: 60, textAlign: 'center' }}>
      Connect a repository first.
    </div>
  );

  let modules = data.modules.filter(m => filter === 'all' || m.risk === filter);
  modules = [...modules].sort((a, b) => b[sort] - a[sort]);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>Module Risk Scores</h2>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 12, color: 'var(--muted)' }}>Sort by:</span>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            style={{
              padding: '5px 10px', borderRadius: 6, border: '1px solid var(--border2)',
              background: 'var(--surface2)', color: 'var(--text)', fontSize: 12
            }}>
            <option value="score">Risk Score</option>
            <option value="complexity">Complexity</option>
            <option value="churn">Churn</option>
            <option value="loc">Lines of Code</option>
          </select>
          <div style={{ display: 'flex', gap: 6 }}>
            {['all', 'high', 'medium', 'low'].map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding: '5px 14px', borderRadius: 20, border: '1px solid var(--border)',
                background: filter === f ? 'var(--surface2)' : 'transparent',
                color: filter === f ? 'var(--text)' : 'var(--muted)',
                fontSize: 12, fontWeight: filter === f ? 500 : 400
              }}>{f.charAt(0).toUpperCase() + f.slice(1)}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 100px',
          padding: '10px 20px', borderBottom: '1px solid var(--border)',
          fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em'
        }}>
          <span>Module</span><span>Complexity</span><span>Churn</span><span>LOC</span><span>Risk Score</span>
        </div>
        {modules.length === 0 && (
          <div style={{ padding: 24, textAlign: 'center', color: 'var(--muted)', fontSize: 13 }}>
            No modules found for this filter.
          </div>
        )}
        {modules.map((m, i) => (
          <div key={i}
            style={{
              display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 100px',
              padding: '14px 20px', borderBottom: '1px solid var(--border)',
              alignItems: 'center', transition: 'background 0.1s', cursor: 'default'
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--surface2)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 13, fontWeight: 500 }}>{m.name}</span>
                <span style={{
                  fontSize: 10, padding: '2px 7px', borderRadius: 20,
                  background: BADGE[m.risk].bg, color: BADGE[m.risk].color, fontWeight: 500
                }}>{m.risk}</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'monospace', marginTop: 2 }}>{m.file}</div>
            </div>
            <div style={{ fontSize: 13, color: m.complexity > 10 ? '#fbbf24' : 'var(--text)' }}>
              {m.complexity}
            </div>
            <div style={{ fontSize: 13 }}>{m.churn}</div>
            <div style={{ fontSize: 13 }}>{m.loc}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ flex: 1, height: 4, background: 'var(--surface2)', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{
                  width: `${m.score}%`, height: '100%',
                  background: BADGE[m.risk].color, borderRadius: 2
                }}></div>
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, color: BADGE[m.risk].color, minWidth: 24, textAlign: 'right' }}>
                {m.score}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}