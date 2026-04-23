import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export default function Trend({ data }) {
  if (!data) return (
    <div style={{ color: 'var(--muted)', fontSize: 14, marginTop: 60, textAlign: 'center' }}>
      Connect a repository first.
    </div>
  );

  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em', marginBottom: 20 }}>Debt Growth Trend</h2>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 24, marginBottom: 16 }}>
        <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 20 }}>
          Monthly commit activity
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data.trend} margin={{ top: 0, right: 0, bottom: 0, left: -20 }}>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6b6b80' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#6b6b80' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                background: '#1c1c26', border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8, fontSize: 12
              }}
              cursor={{ fill: 'rgba(255,255,255,0.03)' }}
            />
            <Bar dataKey="activity" fill="#7c6af7" radius={[4, 4, 0, 0]} name="Files Changed" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 16 }}>
        {[
          { label: 'Total Commits', value: data.commits?.length || 0 },
          { label: 'Avg Files/Commit', value: data.commits?.length ? Math.round(data.commits.reduce((a,c) => a + c.files, 0) / data.commits.length) : 0 },
          { label: 'Total Lines Changed', value: data.commits?.reduce((a,c) => a + c.added + c.deleted, 0) || 0 },
        ].map(s => (
          <div key={s.label} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: '16px 20px' }}>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em' }}>{s.value.toLocaleString()}</div>
          </div>
        ))}
      </div>

      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12, padding: 20 }}>
        <div style={{ fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 14 }}>
          Commit log
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 300, overflowY: 'auto' }}>
          {(data.commits || []).map((c, i) => (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: '52px 1fr 80px 90px',
              gap: 14, alignItems: 'center', fontSize: 12,
              padding: '6px 0', borderBottom: '1px solid var(--border)'
            }}>
              <code style={{ color: 'var(--accent)' }}>{c.hash}</code>
              <span style={{ color: 'var(--muted2)' }}>{c.message}</span>
              <span style={{ color: 'var(--success)', textAlign: 'right' }}>+{c.added}</span>
              <span style={{ color: 'var(--muted)', textAlign: 'right' }}>{c.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}