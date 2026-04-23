const SCORE_COLOR = s => s >= 65 ? '#f87171' : s >= 35 ? '#fbbf24' : '#34d399';

export default function Dashboard({ data }) {
  if (!data) return (
    <div style={{ color: 'var(--muted)', fontSize: 14, marginTop: 60, textAlign: 'center' }}>
      Connect a repository first to see the dashboard.
    </div>
  );

  const { overall_score, total_modules, high_count, medium_count, low_count, commits } = data;

  const stats = [
    { label: 'Debt Score', value: overall_score, color: SCORE_COLOR(overall_score), sub: overall_score >= 65 ? 'High risk' : overall_score >= 35 ? 'Medium risk' : 'Low risk' },
    { label: 'Modules Analyzed', value: total_modules, color: 'var(--text)', sub: 'files scanned' },
    { label: 'High Risk', value: high_count, color: '#f87171', sub: 'need immediate fix' },
    { label: 'Recent Commits', value: commits?.length || 0, color: 'var(--text)', sub: 'last 180 days' },
  ];

  const exportReport = () => {
    const lines = [
      'TECHNICAL DEBT REPORT',
      '=====================',
      `Repository: ${data.repo}`,
      `Overall Debt Score: ${overall_score}`,
      `Total Modules: ${total_modules}`,
      `High Risk: ${high_count} | Medium: ${medium_count} | Low: ${low_count}`,
      '',
      'TOP MODULES BY RISK:',
      ...data.modules.slice(0,10).map(m => `  ${m.name} — Score: ${m.score} (${m.risk}) — ${m.file}`),
      '',
      'RECOMMENDATIONS:',
      ...data.recommendations.map(r => `  [${r.priority.toUpperCase()}] ${r.module}: ${r.issue}`)
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'debt-report.txt';
    a.click();
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>Overview</h2>
          <p style={{ color: 'var(--muted2)', fontSize: 13, marginTop: 4 }}>{data.repo}</p>
        </div>
        <button onClick={exportReport} style={{
          padding: '8px 16px', borderRadius: 8, border: '1px solid var(--border2)',
          background: 'var(--surface)', color: 'var(--text)', fontSize: 13, fontWeight: 500
        }}>Export Report ↓</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 24 }}>
        {stats.map(s => (
          <div key={s.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '18px 20px' }}>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 30, fontWeight: 700, color: s.color, letterSpacing: '-0.03em' }}>{s.value}</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 16 }}>Risk breakdown</div>
          {[['High', high_count, '#f87171'], ['Medium', medium_count, '#fbbf24'], ['Low', low_count, '#34d399']].map(([label, count, color]) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: color, flexShrink: 0 }}></div>
              <div style={{ flex: 1, fontSize: 13 }}>{label} risk</div>
              <div style={{ width: 120, height: 4, background: 'var(--surface2)', borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ width: `${Math.round((count / total_modules) * 100)}%`, height: '100%', background: color, borderRadius: 2 }}></div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 500, minWidth: 20, textAlign: 'right' }}>{count}</div>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
          <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 16 }}>Recent commits</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 160, overflowY: 'auto' }}>
            {(commits || []).slice(0, 8).map((c, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <code style={{ fontSize: 11, color: 'var(--accent)', flexShrink: 0, marginTop: 1 }}>{c.hash}</code>
                <span style={{ fontSize: 12, color: 'var(--muted2)', lineHeight: 1.4 }}>{c.message}</span>
                <span style={{ fontSize: 11, color: 'var(--muted)', flexShrink: 0, marginLeft: 'auto' }}>{c.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}