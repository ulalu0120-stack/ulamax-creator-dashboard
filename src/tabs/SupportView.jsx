import { useState } from 'react';
import { TICKETS, MESSAGES } from '../components/data.js';

const SupportView = ({ onModal }) => {
  const [active, setActive] = useState(TICKETS[0]);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Support</h1>
          <div className="sub">All conversations are mediated by ULAMAX. We never connect you with brands directly — this protects your time, payment, and reputation.</div>
        </div>
        <div className="actions">
          <button className="btn primary" onClick={() => onModal('new_ticket')}>New ticket</button>
        </div>
      </div>

      <div className="trust lav">
        <span className="ic">🛡</span>
        <div>
          <b>Why no direct brand chat?</b> ULAMAX support handles all back-and-forth so you don't get stuck negotiating, chasing late payments, or interpreting vague feedback. Brand requests reach you as <b>structured tickets</b> with timecodes and clear actions.
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 14, height: 560 }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div className="card-head" style={{ padding: '12px 14px' }}>
            <h3 style={{ fontSize: 12 }}>Tickets · {TICKETS.length}</h3>
            <div style={{ display: 'flex', gap: 4 }}>
              <button className="btn sm ghost" style={{ fontSize: 11 }}>All</button>
              <button className="btn sm" style={{ fontSize: 11 }}>Open</button>
            </div>
          </div>
          <div style={{ flex: 1, overflow: 'auto' }}>
            {TICKETS.map(t => (
              <button key={t.id}
                onClick={() => setActive(t)}
                style={{
                  width: '100%', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 5,
                  padding: '12px 14px', border: 'none', borderBottom: '1px solid var(--line)',
                  background: active?.id === t.id ? 'var(--peach-4)' : 'transparent',
                  borderLeft: active?.id === t.id ? '3px solid var(--peach)' : '3px solid transparent',
                  cursor: 'pointer'
                }}>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-3)' }}>{t.id}</span>
                  {t.unread && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--peach)' }}></span>}
                  <span className={`pill ${t.priority === 'high' ? 'bad' : t.priority === 'med' ? 'warn' : 'outline'}`} style={{ fontSize: 9, marginLeft: 'auto' }}>
                    {t.priority}
                  </span>
                </div>
                <div style={{ fontSize: 12.5, fontWeight: t.unread ? 700 : 500, lineHeight: 1.3 }}>{t.subject}</div>
                <div style={{ fontSize: 10.5, color: 'var(--ink-3)', display: 'flex', justifyContent: 'space-between' }}>
                  <span>{t.brand || 'General'}</span>
                  <span>{t.updated}</span>
                </div>
                <span className={`pill ${t.status === 'resolved' ? 'good' : t.status === 'pending_admin' ? 'warn' : 'lav'}`} style={{ fontSize: 9, alignSelf: 'flex-start' }}>
                  {t.status === 'resolved' ? '✓ Resolved' : t.status === 'pending_admin' ? '· Awaiting ULAMAX' : '· Open'}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {active ? (
            <>
              <div className="card-head" style={{ padding: '14px 18px', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <h3 style={{ fontSize: 14, margin: 0 }}>{active.subject}</h3>
                    <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-3)' }}>{active.id}</span>
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 4 }}>
                    {active.brand} · Opened {active.updated} · Mediated by ULAMAX support
                  </div>
                </div>
                <button className="btn sm">Resolve</button>
              </div>

              <div style={{ flex: 1, overflow: 'auto', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 14, background: 'var(--surface-2)' }}>
                {MESSAGES.map((m, i) => {
                  if (m.type === 'info') return (
                    <div key={i} style={{ textAlign: 'center', fontSize: 11, color: 'var(--ink-3)', padding: '4px 0' }}>
                      <span style={{ padding: '4px 12px', background: 'white', borderRadius: 999, border: '1px solid var(--line)' }}>{m.text} · {m.time}</span>
                    </div>
                  );
                  const mine = m.who === 'creator';
                  return (
                    <div key={i} style={{ display: 'flex', flexDirection: mine ? 'row-reverse' : 'row', gap: 8, alignItems: 'flex-end' }}>
                      <div className={`av ${m.who === 'admin' ? 'lav' : 'peach'}`} style={{ width: 28, height: 28 }}></div>
                      <div style={{ maxWidth: '70%', display: 'flex', flexDirection: 'column', gap: 3, alignItems: mine ? 'flex-end' : 'flex-start' }}>
                        <div style={{ fontSize: 10.5, color: 'var(--ink-3)', fontWeight: 600 }}>
                          {m.who === 'admin' ? 'ULAMAX support' : 'You'} · {m.time}
                        </div>
                        <div style={{
                          background: mine ? 'var(--peach)' : 'white',
                          color: mine ? 'white' : 'var(--ink)',
                          border: mine ? 'none' : '1px solid var(--line)',
                          padding: '10px 14px', borderRadius: 12, fontSize: 13, lineHeight: 1.45
                        }}>
                          {m.text}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div style={{ padding: '12px 16px', borderTop: '1px solid var(--line)', display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                <textarea placeholder="Reply to ULAMAX support…" rows={1} style={{
                  flex: 1, border: '1px solid var(--line)', borderRadius: 10, padding: '10px 14px',
                  fontSize: 13, resize: 'none', fontFamily: 'inherit'
                }} />
                <button className="btn ghost sm">📎</button>
                <button className="btn primary">Send</button>
              </div>
            </>
          ) : (
            <div className="empty" style={{ margin: 'auto' }}>
              <div className="ic">💬</div>
              <h4>Select a ticket</h4>
              <div>Or open a new one</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SupportView;
