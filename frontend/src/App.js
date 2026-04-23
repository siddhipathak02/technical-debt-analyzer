import { useState } from 'react';
import Connect from './pages/Connect';
import Dashboard from './pages/Dashboard';
import Modules from './pages/Modules';
import Recommendations from './pages/Recommendations';
import Trend from './pages/Trend';
import './index.css';

const NAV = [
  { id: 'connect', label: 'Repository' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'modules', label: 'Module Risk' },
  { id: 'trend', label: 'Debt Trend' },
  { id: 'recs', label: 'Recommendations' },
];

export default function App() {
  const [tab, setTab] = useState('connect');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const analyze = async (url) => {
    setLoading(true); setError(''); setData(null);
    try {
      const res = await fetch('http://localhost:8000/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error || 'Analysis failed');
      setData(json);
      setTab('dashboard');
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  const pages = { connect: Connect, dashboard: Dashboard, modules: Modules, trend: Trend, recs: Recommendations };
  const Page = pages[tab];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '0 24px', height: 52,
        background: 'var(--surface)', borderBottom: '1px solid var(--border)',
        position: 'sticky', top: 0, zIndex: 100
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginRight: 24 }}>
          <div style={{ width: 22, height: 22, borderRadius: 6, background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 10L6 2L10 10" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M3.5 7h5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span style={{ fontWeight: 600, fontSize: 14, letterSpacing: '-0.02em' }}>DebtScan</span>
        </div>
        {NAV.map(n => (
          <button key={n.id} onClick={() => setTab(n.id)} style={{
            padding: '5px 12px', borderRadius: 6, border: 'none', fontSize: 13,
            background: tab === n.id ? 'var(--surface2)' : 'transparent',
            color: tab === n.id ? 'var(--text)' : 'var(--muted)',
            fontWeight: tab === n.id ? 500 : 400,
            transition: 'all 0.15s'
          }}>{n.label}</button>
        ))}
        {data && (
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--success)' }}></div>
            <span style={{ fontSize: 12, color: 'var(--muted2)' }}>
              {data.repo.split('/').slice(-2).join('/')}
            </span>
          </div>
        )}
      </nav>
      <main style={{ flex: 1, padding: 24, maxWidth: 1100, margin: '0 auto', width: '100%' }}>
        <Page data={data} onAnalyze={analyze} loading={loading} error={error} />
      </main>
    </div>
  );
}