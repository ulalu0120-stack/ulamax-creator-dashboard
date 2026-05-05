import { Ico, ICONS } from '../components/icons.jsx';
import { EARNINGS } from '../components/data.js';

const EarningsView = ({ onModal }) => (
  <div className="page">
    <div className="page-head">
      <div>
        <h1>Earnings</h1>
        <div className="sub">Lifetime ${EARNINGS.total.toLocaleString()} · Next payout {EARNINGS.nextPayout} · Stripe Connect {EARNINGS.payoutMethod}</div>
      </div>
      <div className="actions">
        <button className="btn">Export CSV</button>
        <button className="btn primary" onClick={() => onModal('withdraw')}>Withdraw ${EARNINGS.available} →</button>
      </div>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
      <div className="card padded" style={{ background: 'linear-gradient(135deg, var(--peach-4), white)', border: '1px solid var(--peach-3)', padding: 24 }}>
        <div style={{ fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 700 }}>Available now</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 42, fontWeight: 800, letterSpacing: '-0.025em' }}>${EARNINGS.available}</div>
          <div style={{ fontSize: 13, color: 'var(--good)', fontWeight: 600 }}>+ ${EARNINGS.pending} pending</div>
        </div>
        <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4 }}>Auto-payout to {EARNINGS.payoutMethod} on {EARNINGS.nextPayout}</div>

        <div style={{ marginTop: 18 }}>
          <div style={{ display: 'flex', height: 8, borderRadius: 5, overflow: 'hidden', background: 'var(--surface-2)' }}>
            <div style={{ flex: EARNINGS.available, background: 'var(--peach)' }}></div>
            <div style={{ flex: EARNINGS.pending, background: 'var(--warn)' }}></div>
            <div style={{ flex: EARNINGS.protected, background: 'var(--good)' }}></div>
          </div>
          <div style={{ display: 'flex', gap: 14, marginTop: 8, fontSize: 11.5, color: 'var(--ink-2)' }}>
            <span><span className="dot peach" style={{ marginRight: 5 }}></span>Available <b style={{ color: 'var(--ink)' }}>${EARNINGS.available}</b></span>
            <span><span className="dot warn" style={{ marginRight: 5 }}></span>In QC <b style={{ color: 'var(--ink)' }}>${EARNINGS.pending}</b></span>
            <span><span className="dot good" style={{ marginRight: 5 }}></span>Escrowed <b style={{ color: 'var(--ink)' }}>${EARNINGS.protected}</b></span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="trust good">
          <span className="ic">🛡</span>
          <div>
            <b>Escrow protection on every gig.</b>
            <div style={{ fontSize: 11, marginTop: 2, opacity: 0.85 }}>Brand pre-funds at brief stage. ULAMAX releases on QC pass — never relies on brand to "remember to pay".</div>
          </div>
        </div>
        <div className="card padded" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div>
            <div style={{ fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 700 }}>This month</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 18, fontWeight: 700, marginTop: 4 }}>${EARNINGS.thisMonth}</div>
          </div>
          <div>
            <div style={{ fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 700 }}>Last month</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 18, fontWeight: 700, marginTop: 4, color: 'var(--ink-2)' }}>${EARNINGS.lastMonth}</div>
          </div>
          <div>
            <div style={{ fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 700 }}>Avg per gig</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 18, fontWeight: 700, marginTop: 4 }}>$365</div>
          </div>
          <div>
            <div style={{ fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 700 }}>Bonuses earned</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 18, fontWeight: 700, marginTop: 4, color: 'var(--good)' }}>$280</div>
          </div>
        </div>
      </div>
    </div>

    <div className="card">
      <div className="card-head">
        <h3>Last 6 months</h3>
        <div style={{ display: 'flex', gap: 4 }}>
          <button className="btn sm">6M</button>
          <button className="btn sm ghost">1Y</button>
          <button className="btn sm ghost">All</button>
        </div>
      </div>
      <div className="card-body">
        <svg width="100%" height="160" viewBox="0 0 800 160" preserveAspectRatio="none">
          <defs>
            <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--peach)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="var(--peach)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 40, 80, 120].map(y => (
            <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="var(--line)" strokeDasharray="2,4" />
          ))}
          <path d="M0,120 L130,90 L260,100 L390,70 L520,50 L650,55 L800,30 L800,160 L0,160 Z" fill="url(#grad)" />
          <path d="M0,120 L130,90 L260,100 L390,70 L520,50 L650,55 L800,30" fill="none" stroke="var(--peach)" strokeWidth="2.5" strokeLinecap="round" />
          {[120, 90, 100, 70, 50, 55, 30].map((y, i) => (
            <circle key={i} cx={i * 130 + (i === 6 ? 20 : 0)} cy={y} r="4" fill="white" stroke="var(--peach)" strokeWidth="2" />
          ))}
        </svg>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--ink-3)', fontFamily: 'var(--mono)', marginTop: 8 }}>
          <span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span style={{ color: 'var(--peach)', fontWeight: 700 }}>Jun (proj)</span>
        </div>
      </div>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
      <div className="card">
        <div className="card-head">
          <h3>Awaiting release</h3>
          <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>${EARNINGS.pending} in 4 jobs</span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          {[
            { nm: 'Lume Sleep · Pillow review', state: 'In QC', days: '~2h', pay: 220, c: 'warn' },
            { nm: 'Halo Serum · Hook A', state: 'Approved · clearing', days: 'Fri', pay: 240, c: 'good' },
            { nm: 'Trail Co. · Hike POV', state: 'Filming', days: '4d', pay: 300, c: 'peach' },
            { nm: 'Sage · Patch test', state: 'Filming', days: '6d', pay: 195, c: 'peach' },
          ].map((p, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: 12, padding: '12px 16px', borderBottom: i < 3 ? '1px solid var(--line)' : 'none', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 600 }}>{p.nm}</div>
                <span className={`pill ${p.c}`} style={{ fontSize: 10, marginTop: 4, display: 'inline-flex' }}><span className="dot"></span>{p.state}</span>
              </div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', textAlign: 'right' }}>{p.days}</div>
              <div style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 14 }}>${p.pay}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-head">
          <h3>Payout history</h3>
          <span className="more">View all →</span>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          {EARNINGS.withdrawHistory.map((w, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto auto', gap: 12, padding: '12px 16px', borderBottom: i < EARNINGS.withdrawHistory.length - 1 ? '1px solid var(--line)' : 'none', alignItems: 'center' }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--good-3)', color: 'var(--good)', display: 'grid', placeItems: 'center' }}>
                <Ico d={ICONS.check} size={14} />
              </div>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 600 }}>{w.date}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{w.method}</div>
              </div>
              <span className="pill good" style={{ fontSize: 10 }}>Paid</span>
              <div style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 14 }}>${w.amount}</div>
            </div>
          ))}
        </div>
      </div>
    </div>

    <div className="card padded" style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 14, alignItems: 'center' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Ico d={ICONS.shield} size={16} />
          <div style={{ fontWeight: 700, fontSize: 14 }}>2025 tax forms · 1099-NEC</div>
        </div>
        <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 6, lineHeight: 1.5 }}>
          Form 1099-NEC will be issued in January 2026 if your annual earnings exceed $600. Your YTD earnings: <b style={{ color: 'var(--ink)' }}>$1,820</b>.
        </div>
      </div>
      <button className="btn">Download W-9</button>
    </div>
  </div>
);

export default EarningsView;
