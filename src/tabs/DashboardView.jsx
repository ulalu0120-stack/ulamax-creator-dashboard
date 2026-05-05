import { Ico, ICONS } from '../components/icons.jsx';
import { ME, ACTIVE_GIGS, INVITATIONS, EARNINGS } from '../components/data.js';
import { TaskLevelCard, CreatorLevelCard } from '../components/TierCards.jsx';

const KpiCard = ({ l, v, sub, delta, icon }) => (
  <div className="card padded" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 700 }}>{l}</div>
      {icon && <span style={{ color: 'var(--ink-3)' }}><Ico d={icon} size={14} /></span>}
    </div>
    <div className="stat-row">
      <div className="v" style={{ fontSize: 24 }}>{v}</div>
      {delta && <div className={`delta ${delta.startsWith('+') ? 'up' : 'down'}`}>{delta}</div>}
    </div>
    {sub && <div style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>{sub}</div>}
  </div>
);

const InvitationCard = ({ inv, onModal }) => (
  <div className="card padded" style={{ display: 'flex', flexDirection: 'column', gap: 10, position: 'relative' }}>
    <div style={{ position: 'absolute', top: 12, right: 14 }} className="pill warn">
      <span className="dot"></span>{inv.expires} left
    </div>
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <div className="av peach" style={{ width: 36, height: 36 }}></div>
      <div>
        <div style={{ fontWeight: 700, fontSize: 13 }}>{inv.title}</div>
        <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{inv.brand} · {inv.type}</div>
      </div>
    </div>

    <div className="kv" style={{ gridTemplateColumns: '90px 1fr', fontSize: 11.5 }}>
      <div className="k">Platform</div><div className="v">{inv.platform} · {inv.length}</div>
      <div className="k">Due</div><div className="v">{inv.due}</div>
      <div className="k">Rights</div><div className="v">{inv.rights}</div>
      <div className="k">Fit score</div><div className="v"><span className="pill peach"><span className="dot"></span>{inv.fitScore}% match</span></div>
    </div>

    <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, paddingTop: 8, borderTop: '1px dashed var(--line)' }}>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em' }}>${inv.pay}</div>
      <div style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>+ ${inv.bonus} 1st-try bonus</div>
    </div>

    <div style={{ display: 'flex', gap: 6 }}>
      <button className="btn sm" style={{ flex: 1 }} onClick={() => onModal('invitation', inv)}>View brief</button>
      <button className="btn primary sm" style={{ flex: 1 }}>Accept job</button>
    </div>
  </div>
);

const ActiveGigCard = ({ gig, onModal, onTab }) => {
  const statusMap = {
    guide_ready: { pill: 'peach', label: 'Shooting guide ready', cta: 'Open guide', ctaCls: 'primary' },
    qc: { pill: 'warn', label: 'Under ULAMAX QC', cta: 'Awaiting result', ctaCls: 'soft', disabled: true },
    revision: { pill: 'bad', label: 'Revision requested', cta: 'Open feedback', ctaCls: 'danger' },
  };
  const s = statusMap[gig.status];

  return (
    <div className="card padded" style={{ display: 'grid', gridTemplateColumns: '52px 1fr auto', gap: 14, alignItems: 'center' }}>
      <div className={`thumb ${gig.thumb}`} style={{ width: 52, height: 68 }}>
        <div className="play">▶</div>
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ fontWeight: 700, fontSize: 13.5 }}>{gig.title}</div>
          <span className={`pill ${s.pill}`}>
            <span className={gig.status === 'qc' ? 'live-dot' : 'dot'}></span>
            {s.label}
          </span>
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 3 }}>
          {gig.brand} · ${gig.pay} · Step {gig.stageNum} of {gig.stageTotal}
        </div>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: 8 }}>
          <div className="bar" style={{ flex: 1, maxWidth: 240 }}>
            <i style={{ width: `${gig.progress}%`, background: gig.status === 'revision' ? 'var(--bad)' : gig.status === 'qc' ? 'var(--warn)' : 'var(--peach)' }}></i>
          </div>
          <div style={{ fontSize: 11, color: gig.status === 'revision' ? 'var(--bad)' : 'var(--ink-2)', fontWeight: gig.status === 'revision' ? 700 : 500 }}>
            {gig.daysLeft > 0 ? `${gig.daysLeft}d left · ${gig.due}` : gig.due}
          </div>
        </div>
      </div>
      <button
        className={`btn ${s.ctaCls}`}
        disabled={s.disabled}
        onClick={() => onTab && onTab('gigs')}
      >
        {s.cta} →
      </button>
    </div>
  );
};

const NextActionHero = ({ onTab }) => {
  const gig = ACTIVE_GIGS[0];
  return (
    <div className="card padded" style={{
      background: 'linear-gradient(135deg, var(--peach-4), white)',
      border: '1px solid var(--peach-3)',
      padding: 22,
      display: 'grid', gridTemplateColumns: '1fr auto', gap: 18, alignItems: 'center'
    }}>
      <div>
        <span className="pill peach"><span className="live-dot"></span>Your next paid job</span>
        <h2 className="serif" style={{ margin: '10px 0 6px', fontSize: 26, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
          Film {gig.title} today
        </h2>
        <p style={{ margin: 0, color: 'var(--ink-2)', fontSize: 13.5, maxWidth: 480, lineHeight: 1.55 }}>
          {gig.brand} accepted your application. Open the AI shooting guide and upload before <b style={{ color: 'var(--ink)' }}>{gig.due}</b>.
        </p>
        <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
          <button className="btn primary" onClick={() => onTab('gigs')}>
            Open shooting guide →
          </button>
          <button className="btn">View brief</button>
        </div>
      </div>
      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end' }}>
        <div style={{ fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 700 }}>You earn</div>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 32, fontWeight: 800, letterSpacing: '-0.025em' }}>${gig.pay}</div>
        <div style={{ fontSize: 11, color: 'var(--good)', fontWeight: 600 }}>+ ${gig.bonus} if QC pass on 1st try</div>
        <div className="trust good" style={{ padding: '6px 10px', fontSize: 11, marginTop: 6 }}>
          <span className="ic">🛡</span> Protected escrow
        </div>
      </div>
    </div>
  );
};

const DashboardView = ({ onTab, onModal }) => (
  <div className="page">
    <div className="page-head">
      <div>
        <h1>Good morning, {ME.nm.split(' ')[0]}</h1>
        <div className="sub">Tuesday, May 6 · {ACTIVE_GIGS.length} active · {INVITATIONS.length} new invitation{INVITATIONS.length === 1 ? '' : 's'}</div>
      </div>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
      <TaskLevelCard onTab={onTab} />
      <CreatorLevelCard onTab={onTab} />
    </div>

    <NextActionHero onTab={onTab} />

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
      <KpiCard l="Total earnings" v={`$${EARNINGS.total.toLocaleString()}`} sub="lifetime · 12 jobs" icon={ICONS.cash} />
      <KpiCard l="Available" v={`$${EARNINGS.available}`} sub={`Next payout · ${EARNINGS.nextPayout}`} icon={ICONS.shield} />
      <KpiCard l="Active gigs" v={ACTIVE_GIGS.length} sub={`${INVITATIONS.length} invitations waiting`} icon={ICONS.briefcase} />
      <KpiCard l="Avg rating" v={`${ME.rating} ★`} sub={`${ME.ratingCount} brand reviews`} delta="+0.1" icon={ICONS.star} />
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 18 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card">
          <div className="card-head">
            <h3>Active jobs</h3>
            <span className="more" onClick={() => onTab('gigs')}>View all {ACTIVE_GIGS.length} →</span>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {ACTIVE_GIGS.map(g => <ActiveGigCard key={g.id} gig={g} onModal={onModal} onTab={onTab} />)}
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h3>New invitations</h3>
            <span className="more" onClick={() => onTab('gigs')}>{INVITATIONS.length} waiting →</span>
          </div>
          <div className="card-body" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {INVITATIONS.slice(0, 2).map(inv => <InvitationCard key={inv.id} inv={inv} onModal={onModal} />)}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {[
            { l: 'Upload video', ic: ICONS.upload, k: 'gigs', clr: 'peach' },
            { l: 'View payouts', ic: ICONS.cash, k: 'earnings', clr: 'mint' },
            { l: 'Open shooting guide', ic: ICONS.spark, k: 'creative-lab', clr: 'lav' },
            { l: 'Complete profile', ic: ICONS.user, k: 'settings', clr: 'butter' },
          ].map(q => (
            <button key={q.l} className="card padded" style={{
              border: 'none', cursor: 'pointer', textAlign: 'left',
              display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-start',
              transition: 'transform 0.15s, background 0.15s',
              background: 'white'
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'none'}
              onClick={() => onTab(q.k)}>
              <div style={{
                width: 32, height: 32, borderRadius: 9,
                background: q.clr === 'mint' ? 'var(--good-3)' : q.clr === 'lav' ? 'var(--lav-3)' : q.clr === 'butter' ? 'var(--butter-3)' : 'var(--peach-4)',
                color: q.clr === 'mint' ? 'var(--good)' : q.clr === 'lav' ? 'var(--lav)' : q.clr === 'butter' ? 'var(--butter)' : 'var(--peach)',
                display: 'grid', placeItems: 'center'
              }}>
                <Ico d={q.ic} size={16} />
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 600 }}>{q.l}</div>
              <div style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>Quick action →</div>
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card">
          <div className="card-head">
            <h3>Earnings overview</h3>
            <span className="more" onClick={() => onTab('earnings')}>Details →</span>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
              <div style={{ padding: '10px 12px', background: 'var(--surface-mint)', borderRadius: 10 }}>
                <div style={{ fontSize: 9.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 700 }}>Pending</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 16, fontWeight: 700 }}>${EARNINGS.pending}</div>
              </div>
              <div style={{ padding: '10px 12px', background: 'var(--peach-4)', borderRadius: 10 }}>
                <div style={{ fontSize: 9.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 700 }}>Approved</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 16, fontWeight: 700, color: 'var(--peach)' }}>${EARNINGS.available}</div>
              </div>
              <div style={{ padding: '10px 12px', background: 'var(--surface-cool)', borderRadius: 10 }}>
                <div style={{ fontSize: 9.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 700 }}>Paid 30d</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 16, fontWeight: 700 }}>${EARNINGS.paid30d.toLocaleString()}</div>
              </div>
            </div>
            <div className="trust good">
              <span className="ic">🛡</span>
              Your payout is <b>protected by escrow</b> once a job is approved under ULAMAX rules.
            </div>
          </div>
        </div>

        <div className="card padded" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <div style={{
            width: 56, height: 56, borderRadius: '50%',
            background: 'conic-gradient(var(--peach) 0 70%, var(--surface-2) 70% 100%)',
            display: 'grid', placeItems: 'center', flexShrink: 0
          }}>
            <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'white', display: 'grid', placeItems: 'center', fontWeight: 800, color: 'var(--peach)', fontSize: 14, fontFamily: 'var(--mono)' }}>T2</div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Tier 2 · Trusted</div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>{ME.approvedJobs} approved · {ME.onTime}% on-time · {ME.qcPass}% QC pass</div>
            <div style={{ fontSize: 11.5, color: 'var(--peach)', fontWeight: 600, marginTop: 6 }}>3 more approvals → Tier 3 (avg +35% pay)</div>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h3>Profile · {ME.profile}%</h3>
            <span className="more" onClick={() => onTab('settings')}>Finish →</span>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div className="bar"><i style={{ width: `${ME.profile}%` }}></i></div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 6 }}>3 things left</div>
            {[
              { l: 'Connect Instagram', done: false, urgent: true },
              { l: 'Set base pricing', done: false },
              { l: 'Add service area', done: false },
            ].map(x => (
              <div key={x.l} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', background: 'var(--surface-2)', borderRadius: 8, fontSize: 12 }}>
                <span style={{ width: 14, height: 14, borderRadius: 4, border: '1.5px solid var(--ink-4)', display: 'inline-block', flexShrink: 0 }}></span>
                <span style={{ flex: 1 }}>{x.l}</span>
                {x.urgent && <span className="pill peach" style={{ fontSize: 10 }}>+ matches</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h3>Recent activity</h3>
          </div>
          <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { ic: ICONS.check, clr: 'good', txt: 'Halo Serum · Hook A approved by brand', t: '2h ago' },
              { ic: ICONS.cash, clr: 'peach', txt: 'Payment released · $240 → Visa ••4421', t: '4h ago' },
              { ic: ICONS.refresh, clr: 'bad', txt: 'Brewbar requested 1 revision · no charge', t: '1d ago' },
              { ic: ICONS.inbox, clr: 'lav', txt: 'New invitation from Trail Co.', t: '1d ago' },
            ].map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{
                  width: 26, height: 26, borderRadius: 7,
                  background: a.clr === 'good' ? 'var(--good-3)' : a.clr === 'lav' ? 'var(--lav-3)' : a.clr === 'bad' ? 'var(--bad-3)' : 'var(--peach-4)',
                  color: a.clr === 'good' ? 'var(--good)' : a.clr === 'lav' ? 'var(--lav)' : a.clr === 'bad' ? 'var(--bad)' : 'var(--peach)',
                  display: 'grid', placeItems: 'center', flexShrink: 0
                }}>
                  <Ico d={a.ic} size={13} />
                </div>
                <div style={{ flex: 1, fontSize: 12.5 }}>
                  <div style={{ lineHeight: 1.4 }}>{a.txt}</div>
                  <div style={{ fontSize: 10.5, color: 'var(--ink-3)', marginTop: 1 }}>{a.t}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default DashboardView;
export { InvitationCard, ActiveGigCard, KpiCard };
