import { useState } from 'react';
import { Ico, ICONS } from '../components/icons.jsx';
import { ME, VIDEOS, SCHEDULE, CREATIVE_TIPS, KNOWLEDGE, MEDIA_KIT, GROWTH } from '../components/data.js';
import { KpiCard } from './DashboardView.jsx';

/* ============================================================
   My Videos
   ============================================================ */
export const VideosView = ({ onModal }) => {
  const [filt, setFilt] = useState('all');
  const filtered = filt === 'all' ? VIDEOS : VIDEOS.filter(v => v.status === filt);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>My Videos</h1>
          <div className="sub">{VIDEOS.length} total · {VIDEOS.filter(v => v.status === 'approved').length} approved</div>
        </div>
        <div className="actions">
          <button className="btn">Download all</button>
        </div>
      </div>

      <div className="tabs">
        {[
          { k: 'all', l: 'All', n: VIDEOS.length },
          { k: 'approved', l: 'Approved', n: VIDEOS.filter(v => v.status === 'approved').length },
          { k: 'qc', l: 'In QC', n: VIDEOS.filter(v => v.status === 'qc').length },
          { k: 'revision', l: 'Revisions', n: VIDEOS.filter(v => v.status === 'revision').length },
          { k: 'pending', l: 'Drafts', n: VIDEOS.filter(v => v.status === 'pending').length },
        ].map(t => (
          <button key={t.k} className={`tab ${filt === t.k ? 'active' : ''}`} onClick={() => setFilt(t.k)}>
            {t.l} <span className="count">{t.n}</span>
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {filtered.map(v => (
          <div key={v.id} className="card" style={{ overflow: 'hidden' }}>
            <div className="thumb peach" style={{ height: 200, borderRadius: 0, position: 'relative' }}>
              <div className="play">▶</div>
              <span style={{ position: 'absolute', top: 10, left: 10 }} className={`pill ${v.status === 'approved' ? 'good' : v.status === 'qc' ? 'warn' : v.status === 'revision' ? 'bad' : 'outline'}`}>
                {v.status === 'approved' ? '✓ Approved' : v.status === 'qc' ? '· In QC' : v.status === 'revision' ? '↺ Revision' : 'Draft'}
              </span>
              <span style={{ position: 'absolute', bottom: 10, right: 10, fontFamily: 'var(--mono)', fontSize: 10, padding: '3px 7px', background: 'rgba(0,0,0,0.6)', color: 'white', borderRadius: 4 }}>
                {v.version}
              </span>
            </div>
            <div style={{ padding: '12px 14px' }}>
              <div style={{ fontWeight: 600, fontSize: 13 }}>{v.title}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 3 }}>{v.brand} · {v.slot}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                <div style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 14 }}>${v.pay}</div>
                <button className="btn sm">View</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ============================================================
   Schedule
   ============================================================ */
export const ScheduleView = () => (
  <div className="page">
    <div className="page-head">
      <div>
        <h1>Schedule</h1>
        <div className="sub">Set when you're available so we don't waste your time with bad-fit invitations.</div>
      </div>
    </div>

    <div className="card padded">
      <h3 style={{ margin: '0 0 14px', fontSize: 15 }}>Weekly availability</h3>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18, padding: 14, background: 'var(--surface-2)', borderRadius: 10 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600, fontSize: 13 }}>Max gigs per week</div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>We won't send invitations beyond this cap.</div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {[1, 2, 3, 4, 5, 6].map(n => (
            <button key={n} className={`btn sm ${n === SCHEDULE.weeklyMax ? 'primary' : ''}`} style={{ minWidth: 36 }}>{n}</button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
        {SCHEDULE.days.map(d => (
          <button key={d.d} style={{
            padding: '14px 10px',
            border: `1.5px solid ${d.on ? 'var(--peach)' : 'var(--line)'}`,
            background: d.on ? 'var(--peach-4)' : 'white',
            color: d.on ? 'var(--peach)' : 'var(--ink-3)',
            borderRadius: 10, fontWeight: 600, fontSize: 13, cursor: 'pointer'
          }}>
            {d.d}<br />
            <span style={{ fontSize: 10, fontWeight: 500 }}>{d.on ? 'Available' : 'Off'}</span>
          </button>
        ))}
      </div>
    </div>

    <div className="card">
      <div className="card-head">
        <h3>Blocked dates</h3>
        <button className="btn sm primary">+ Add block</button>
      </div>
      <div className="card-body" style={{ padding: 0 }}>
        {SCHEDULE.blocked.map((b, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 14, padding: '14px 18px', borderBottom: i < SCHEDULE.blocked.length - 1 ? '1px solid var(--line)' : 'none', alignItems: 'center' }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--bad-3)', color: 'var(--bad)', display: 'grid', placeItems: 'center' }}>
              <Ico d={ICONS.calendar} size={14} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>{b.date}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{b.reason}</div>
            </div>
            <button className="btn sm ghost">Remove</button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ============================================================
   Media Kit
   ============================================================ */
export const MediaKitView = () => (
  <div className="page">
    <div className="page-head">
      <div>
        <h1>Media Kit</h1>
        <div className="sub">Your public profile · brands see this when matching.</div>
      </div>
      <div className="actions">
        <button className="btn">Copy link</button>
        <button className="btn primary">Preview public profile →</button>
      </div>
    </div>

    <div className="card" style={{ overflow: 'hidden' }}>
      <div style={{ height: 140, background: 'linear-gradient(135deg, var(--peach-2), var(--peach-3))' }}></div>
      <div style={{ padding: '0 24px 22px', marginTop: -40 }}>
        <div className="av peach" style={{ width: 80, height: 80, border: '4px solid white' }}>
          <div className="verify">✓</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 18 }}>{ME.nm} · @{MEDIA_KIT.handle.split('/').pop()}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 3 }}>{ME.city} · {ME.tier} · ★ {ME.rating} ({ME.ratingCount} reviews)</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {MEDIA_KIT.socials.map(s => (
              <span key={s.p} className="pill outline">{s.p} · {s.n}</span>
            ))}
          </div>
        </div>
        <p style={{ margin: '14px 0 0', fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.6, maxWidth: 560 }}>{MEDIA_KIT.bio}</p>
      </div>
    </div>

    <div className="card">
      <div className="card-head">
        <h3>Portfolio · {MEDIA_KIT.portfolio.length} pinned</h3>
        <button className="btn sm">Manage</button>
      </div>
      <div className="card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        {MEDIA_KIT.portfolio.map(p => (
          <div key={p.nm} className={`thumb ${p.thumb}`} style={{ aspectRatio: '9/16' }}>
            <div className="play">▶</div>
          </div>
        ))}
        <div style={{ aspectRatio: '9/16', border: '2px dashed var(--line)', borderRadius: 8, display: 'grid', placeItems: 'center', color: 'var(--ink-3)', fontSize: 12 }}>
          + Add work
        </div>
      </div>
    </div>

    <div className="card">
      <div className="card-head"><h3>Stats brands see</h3></div>
      <div className="card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        <KpiCard l="QC pass rate" v={`${ME.qcPass}%`} sub="91 of 100 last 90d" />
        <KpiCard l="On-time delivery" v={`${ME.onTime}%`} sub="46 of 48 jobs" />
        <KpiCard l="Brand re-hire" v="64%" sub="9 brands · 14 jobs" />
        <KpiCard l="Avg rating" v={`${ME.rating}★`} sub={`${ME.ratingCount} reviews`} />
      </div>
    </div>
  </div>
);

/* ============================================================
   Creative Lab
   ============================================================ */
export const CreativeLabView = () => (
  <div className="page">
    <div className="page-head">
      <div>
        <h1>Creative Lab</h1>
        <div className="sub">AI shooting briefs for your active gigs + a knowledge base of what works.</div>
      </div>
      <span className="pill butter">NEW · in beta</span>
    </div>

    <div className="card" style={{ borderColor: 'var(--peach-2)', background: 'var(--peach-4)' }}>
      <div className="card-head" style={{ borderColor: 'var(--peach-2)' }}>
        <div>
          <h3 style={{ margin: 0 }}>AI shooting brief · {CREATIVE_TIPS.current.gig}</h3>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 3 }}>For {CREATIVE_TIPS.current.brand} · auto-generated from brief</div>
        </div>
        <button className="btn sm">Open in gig →</button>
      </div>
      <div className="card-body" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {CREATIVE_TIPS.blocks.map(b => (
          <div key={b.l} style={{ padding: 14, background: 'white', border: '1px solid var(--line)', borderRadius: 10 }}>
            <div style={{ fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 700, color: b.l === 'DO NOT SAY' ? 'var(--bad)' : 'var(--ink-3)', marginBottom: 8 }}>
              {b.l}
            </div>
            <ul style={{ margin: 0, padding: '0 0 0 16px', fontSize: 12.5, lineHeight: 1.7, color: 'var(--ink-2)' }}>
              {b.items.map((it, i) => <li key={i}>{it}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>

    <div className="card">
      <div className="card-head">
        <h3>Knowledge base</h3>
        <span className="more">Browse all →</span>
      </div>
      <div className="card-body" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {KNOWLEDGE.map(k => (
          <div key={k.title} style={{ padding: 14, border: '1px solid var(--line)', borderRadius: 10, cursor: 'pointer' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
              <span className="chip">{k.cat}</span>
              {k.isNew && <span className="pill butter" style={{ fontSize: 10 }}>NEW</span>}
              <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--ink-3)' }}>{k.read}</span>
            </div>
            <div style={{ fontWeight: 700, fontSize: 14, marginTop: 4 }}>{k.title}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 6, lineHeight: 1.5 }}>{k.excerpt}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ============================================================
   Growth Engine
   ============================================================ */
export const GrowthView = () => (
  <div className="page">
    <div className="page-head">
      <div>
        <h1>Growth Engine</h1>
        <div className="sub">AI-driven insights to unlock more invitations and higher pay.</div>
      </div>
      <span className="pill butter">NEW · in beta</span>
    </div>

    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
      <div className="card padded" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: `conic-gradient(var(--butter) 0 ${GROWTH.profileScore}%, var(--surface-2) ${GROWTH.profileScore}% 100%)`,
          display: 'grid', placeItems: 'center', flexShrink: 0
        }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'white', display: 'grid', placeItems: 'center', fontWeight: 800, color: 'var(--ink)', fontFamily: 'var(--mono)', fontSize: 18 }}>{GROWTH.profileScore}%</div>
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Profile fit</div>
          <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4, lineHeight: 1.5 }}>Adding Instagram + base price would unlock <b>+24 invitations / month</b>.</div>
          <button className="btn sm primary" style={{ marginTop: 10 }}>Optimize →</button>
        </div>
      </div>

      <div className="card padded" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: `conic-gradient(var(--good) 0 ${GROWTH.matchScore}%, var(--surface-2) ${GROWTH.matchScore}% 100%)`,
          display: 'grid', placeItems: 'center', flexShrink: 0
        }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'white', display: 'grid', placeItems: 'center', fontWeight: 800, color: 'var(--good)', fontFamily: 'var(--mono)', fontSize: 18 }}>{GROWTH.matchScore}</div>
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Match score · top 12% in skincare</div>
          <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4, lineHeight: 1.5 }}>Your hook style + QC pass rate make you a top match for premium brands.</div>
        </div>
      </div>
    </div>

    <div className="card">
      <div className="card-head"><h3>Capabilities · what brands filter on</h3></div>
      <div className="card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {GROWTH.caps.map(c => (
          <div key={c.l} style={{ padding: 14, border: `1px solid ${c.state === 'ok' ? 'var(--good-2)' : 'var(--warn-2)'}`, background: c.state === 'ok' ? 'var(--good-3)' : 'var(--warn-3)', borderRadius: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ color: c.state === 'ok' ? 'var(--good)' : 'var(--warn)' }}>
                <Ico d={c.state === 'ok' ? ICONS.check : ICONS.clock} size={13} />
              </span>
              <div style={{ fontWeight: 700, fontSize: 13 }}>{c.l}</div>
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-2)', marginTop: 6 }}>{c.note}</div>
          </div>
        ))}
      </div>
    </div>

    <div className="card padded" style={{ background: 'var(--lav-3)', borderColor: 'var(--lav-2)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
        <Ico d={ICONS.spark} size={16} />
        <h3 style={{ margin: 0, fontSize: 14 }}>AI insights · this week</h3>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {GROWTH.insights.map((ins, i) => (
          <div key={i} style={{ padding: '10px 14px', background: 'white', borderRadius: 8, fontSize: 12.5, lineHeight: 1.5, color: 'var(--ink-2)' }}>
            <span style={{ color: 'var(--lav)', fontWeight: 700, marginRight: 6 }}>•</span>{ins}
          </div>
        ))}
      </div>
    </div>
  </div>
);
