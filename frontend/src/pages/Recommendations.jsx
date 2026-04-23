const COLORS = {
  critical: { bg: 'rgba(248,113,113,0.1)', color: '#f87171', dot: '#f87171' },
  high: { bg: 'rgba(251,191,36,0.1)', color: '#fbbf24', dot: '#fbbf24' },
  medium: { bg: 'rgba(94,234,212,0.1)', color: '#5eead4', dot: '#5eead4' }
};

export default function Recommendations({ data }) {
  if (!data) return (
    <div style={{ color: 'var(--muted)', fontSize: 14, marginTop: 60, textAlign: 'center' }}>
      Connect a repository first.
    </div>
  );

  if (data.recommendations.length === 0) return (
    <div style={{ color: 'var(--muted)', fontSize: 14, marginTop: 60, textAlign: 'center' }}>
      No recommendations — this repo looks clean! 🎉
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>Refactoring Recommendations</h2>
        <p style={{ color: 'var(--muted2)', fontSize: 13, marginTop: 4 }}>
          Based on ML analysis of complexity, churn, and risk scores
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {data.recommendations.map((r, i) => {
          const c = COLORS[r.priority] || COLORS.medium;
          return (
            <div key={i} style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 12, padding: 20,
              borderLeft: `3px solid ${c.dot}`
            }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 8, background: c.bg,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: c.dot }}></div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{r.module}</span>
                    <span style={{
                      fontSize: 11, padding: '2px 8px', borderRadius: 20,
                      background: c.bg, color: c.color, fontWeight: 500
                    }}>{r.priority}</span>
                    <span style={{ fontSize: 11, color: 'var(--muted)', marginLeft: 'auto' }}>
                      Est. {r.effort}
                    </span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--muted2)', lineHeight: 1.6, marginBottom: 8 }}>
                    {r.issue}
                  </div>
                  <code style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'monospace' }}>
                    {r.file}
                  </code>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{
        marginTop: 24, padding: 20, background: 'var(--surface)',
        border: '1px solid var(--border)', borderRadius: 12
      }}>
        <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 12 }}>
          Summary
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {[
            { label: 'Critical issues', value: data.recommendations.filter(r => r.priority === 'critical').length, color: '#f87171' },
            { label: 'High priority', value: data.recommendations.filter(r => r.priority === 'high').length, color: '#fbbf24' },
            { label: 'Total actions', value: data.recommendations.length, color: 'var(--text)' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: s.color, letterSpacing: '-0.02em' }}>{s.value}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}