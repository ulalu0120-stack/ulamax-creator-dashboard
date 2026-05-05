import { useState } from 'react';
import { Ico, ICONS } from '../components/icons.jsx';
import { ACTIVE_GIGS, INVITATIONS } from '../components/data.js';
import { InvitationCard } from './DashboardView.jsx';

const StageStepper = ({ stages, current, status }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginTop: 10 }}>
    {stages.map((s, i) => {
      const done = i < current - 1;
      const active = i === current - 1;
      return (
        <div key={i} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, minWidth: 0 }}>
            <div style={{
              width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
              background: done ? 'var(--good)' : active ? (status === 'revision' ? 'var(--bad)' : 'var(--peach)') : 'var(--surface-2)',
              color: done || active ? 'white' : 'var(--ink-3)',
              border: done || active ? 'none' : '1px solid var(--line)',
              display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 700,
            }}>
              {done ? '✓' : i + 1}
            </div>
            <div style={{
              fontSize: 10, fontWeight: active ? 700 : 500,
              color: active ? 'var(--ink)' : 'var(--ink-3)',
              textAlign: 'center', maxWidth: 80, lineHeight: 1.2
            }}>{s}</div>
          </div>
          {i < stages.length - 1 && (
            <div style={{
              flex: 1, height: 2, background: i < current - 1 ? 'var(--good)' : 'var(--line)',
              margin: '0 4px', marginBottom: 18
            }}></div>
          )}
        </div>
      );
    })}
  </div>
);

const GigDetailCard = ({ gig, onModal }) => {
  const stages = ['Brief', 'Sample', 'Filming', 'QC', 'Approved'];

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '18px 20px 14px', borderBottom: '1px solid var(--line)' }}>
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
          <div className={`thumb ${gig.thumb}`} style={{ width: 64, height: 80 }}>
            <div className="play">▶</div>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap', marginBottom: 5 }}>
              <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>{gig.title}</h3>
              <span className="pill outline" style={{ fontSize: 10 }}>{gig.id}</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>
              {gig.brand} · ${gig.pay} <span style={{ color: 'var(--good)', fontWeight: 600 }}>+ ${gig.bonus} 1st-try bonus</span>
            </div>
            <div style={{ marginTop: 6, fontSize: 11, color: 'var(--ink-3)' }}>{gig.rights}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span className={`pill ${gig.status === 'revision' ? 'bad' : gig.status === 'qc' ? 'warn' : 'peach'}`}>
              <span className={gig.status === 'qc' ? 'live-dot' : 'dot'}></span>
              {gig.stage}
            </span>
            <div style={{ fontSize: 11, color: gig.daysLeft <= 1 ? 'var(--bad)' : 'var(--ink-2)', marginTop: 6, fontWeight: 600 }}>
              Due: {gig.due}
            </div>
          </div>
        </div>

        <StageStepper stages={stages} current={gig.stageNum} status={gig.status} />
      </div>

      <div style={{ padding: '14px 20px', display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, alignItems: 'center', background: 'var(--surface-2)' }}>
        <div style={{ fontSize: 12.5, color: 'var(--ink-2)', lineHeight: 1.5 }}>
          {gig.status === 'guide_ready' && (
            <><b style={{ color: 'var(--ink)' }}>Sample arrived.</b> Open the AI shooting guide for hooks, cut points, and brand musts.</>
          )}
          {gig.status === 'qc' && (
            <><b style={{ color: 'var(--ink)' }}>QC running.</b> {gig.qcChecks}/{gig.qcTotal} checks complete. Result usually within 4h.</>
          )}
          {gig.status === 'revision' && (
            <><b style={{ color: 'var(--bad)' }}>Brand requested revision.</b> {gig.revisionNotes} note{gig.revisionNotes > 1 ? 's' : ''} · No charge per ULAMAX rules.</>
          )}
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <button className="btn sm" onClick={() => onModal('rights', gig)}>Usage rights</button>
          <button className="btn sm" onClick={() => onModal('upload', gig)}>Upload</button>
          {gig.status === 'guide_ready' && <button className="btn primary sm" onClick={() => onModal('guide', gig)}>Open guide →</button>}
          {gig.status === 'revision' && <button className="btn danger sm" onClick={() => onModal('revision_feedback', gig)}>Open feedback →</button>}
          {gig.status === 'qc' && <button className="btn soft sm" disabled>Awaiting QC</button>}
        </div>
      </div>
    </div>
  );
};

const GigsView = ({ onModal }) => {
  const [tab, setTab] = useState('active');

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>My Gigs</h1>
          <div className="sub">{ACTIVE_GIGS.length} active · {INVITATIONS.length} new invitations · 12 lifetime jobs</div>
        </div>
        <div className="actions">
          <button className="btn">Filter</button>
          <button className="btn primary" onClick={() => onModal('browse')}>Browse open jobs</button>
        </div>
      </div>

      <div className="tabs">
        <button className={`tab ${tab === 'active' ? 'active' : ''}`} onClick={() => setTab('active')}>
          Active <span className="count">{ACTIVE_GIGS.length}</span>
        </button>
        <button className={`tab ${tab === 'invitations' ? 'active' : ''}`} onClick={() => setTab('invitations')}>
          Invitations <span className="count">{INVITATIONS.length}</span>
        </button>
        <button className={`tab ${tab === 'completed' ? 'active' : ''}`} onClick={() => setTab('completed')}>
          Completed <span className="count">9</span>
        </button>
        <button className={`tab ${tab === 'declined' ? 'active' : ''}`} onClick={() => setTab('declined')}>
          Declined <span className="count">3</span>
        </button>
      </div>

      {tab === 'active' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {ACTIVE_GIGS.map(g => <GigDetailCard key={g.id} gig={g} onModal={onModal} />)}
        </div>
      )}

      {tab === 'invitations' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
          {INVITATIONS.map(inv => <InvitationCard key={inv.id} inv={inv} onModal={onModal} />)}
        </div>
      )}

      {tab === 'completed' && (
        <div className="card">
          <div className="card-body" style={{ padding: 0 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--surface-2)', fontSize: 11, color: 'var(--ink-3)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  <th style={{ padding: '10px 16px', textAlign: 'left' }}>Gig</th>
                  <th style={{ padding: '10px 16px', textAlign: 'left' }}>Brand</th>
                  <th style={{ padding: '10px 16px', textAlign: 'left' }}>Approved</th>
                  <th style={{ padding: '10px 16px', textAlign: 'right' }}>Pay</th>
                  <th style={{ padding: '10px 16px', textAlign: 'right' }}>Rating</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { nm: 'Mint Tea — POV', brand: 'Mint Tea Co.', date: 'Apr 28', pay: 160, r: 5 },
                  { nm: 'Sage Skincare — patch', brand: 'Sage Skincare', date: 'Apr 21', pay: 195, r: 5 },
                  { nm: 'Halo Serum — Hook B', brand: 'Halo & Co.', date: 'Apr 14', pay: 240, r: 4.8 },
                  { nm: 'Brewbar — pour POV', brand: 'Brewbar Coffee', date: 'Apr 5', pay: 95, r: 4.9 },
                ].map((j, i) => (
                  <tr key={i} style={{ borderTop: '1px solid var(--line)', fontSize: 13 }}>
                    <td style={{ padding: '12px 16px', fontWeight: 600 }}>{j.nm}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--ink-2)' }}>{j.brand}</td>
                    <td style={{ padding: '12px 16px', color: 'var(--ink-2)' }}>{j.date}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right', fontFamily: 'var(--mono)', fontWeight: 700 }}>${j.pay}</td>
                    <td style={{ padding: '12px 16px', textAlign: 'right', color: 'var(--peach)' }}>★ {j.r}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'declined' && (
        <div className="empty">
          <div className="ic">📭</div>
          <h4>No declined jobs in last 30 days</h4>
          <div>Brands you've passed on appear here.</div>
        </div>
      )}
    </div>
  );
};

export default GigsView;
