import { INVITATIONS, EARNINGS } from './data.js';

const Modal = ({ title, children, onClose, size, footer }) => (
  <div className="modal-backdrop" onClick={onClose}>
    <div className={`modal ${size === 'lg' ? 'lg' : ''}`} onClick={e => e.stopPropagation()}>
      <div className="modal-head">
        <h2>{title}</h2>
        <button className="close" onClick={onClose}>✕</button>
      </div>
      <div className="modal-body">{children}</div>
      {footer && <div className="modal-foot">{footer}</div>}
    </div>
  </div>
);

const ModalHub = ({ modal, onClose }) => {
  if (!modal) return null;
  const { kind, payload } = modal;

  if (kind === 'invitation') {
    const inv = payload || INVITATIONS[0];
    return (
      <Modal title={`Invitation · ${inv.brand}`} size="lg" onClose={onClose}
        footer={<>
          <button className="btn" onClick={onClose}>Decline</button>
          <button className="btn primary">Accept job · ${inv.pay}</button>
        </>}>
        <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr', gap: 18 }}>
          <div className="thumb peach" style={{ aspectRatio: '9/16' }}><div className="play">▶</div></div>
          <div>
            <h3 style={{ margin: '0 0 6px', fontSize: 18 }}>{inv.title}</h3>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginBottom: 14 }}>{inv.brand} · Reference cuts · {inv.platform}</div>
            <div className="kv">
              <div className="k">Length</div><div className="v">{inv.length}</div>
              <div className="k">Due</div><div className="v">{inv.due}</div>
              <div className="k">Rights</div><div className="v">{inv.rights}</div>
              <div className="k">Match score</div><div className="v"><span className="pill peach">{inv.fitScore}% fit</span></div>
              <div className="k">Pay</div><div className="v" style={{ fontFamily: 'var(--mono)', fontWeight: 700 }}>${inv.pay} <span style={{ color: 'var(--good)' }}>+ ${inv.bonus} bonus</span></div>
            </div>
            <div className="trust good" style={{ marginTop: 14 }}>
              <span className="ic">🛡</span> Brand has pre-funded escrow. You're paid on QC pass.
            </div>
          </div>
        </div>
      </Modal>
    );
  }

  if (kind === 'guide') {
    const gig = payload;
    return (
      <Modal title="AI shooting guide" size="lg" onClose={onClose}
        footer={<><button className="btn" onClick={onClose}>Close</button><button className="btn primary">I'm filming this →</button></>}>
        <h3 style={{ margin: '0 0 6px' }}>{gig.title}</h3>
        <div style={{ fontSize: 12, color: 'var(--ink-3)', marginBottom: 14 }}>For {gig.brand} · auto-generated from brief</div>
        <div className="trust peach" style={{ marginBottom: 14 }}>
          <span className="ic">💡</span> 30-second video · vertical 9:16 · open in motion, not on a static frame.
        </div>
        {[
          { t: '0:00 — Hook (skeptic-converts)', b: 'Open with skeptical close-up: \'I didn\'t think this would work…\' Hold bottle up at 0:02.' },
          { t: '0:08 — Demo', b: 'Apply 1 pump to back of hand. Mention texture. Verbal: \'It absorbs in 24 seconds.\'' },
          { t: '0:18 — Result', b: 'Cut to glowing skin. Mirror selfie. Verbal: \'Day 5 results.\'' },
          { t: '0:25 — CTA', b: 'Bottle close-up. \'Tap link in bio.\' Hold final frame for 3+ frames.' },
        ].map((s, i) => (
          <div key={i} style={{ padding: 12, marginBottom: 8, background: 'var(--surface-2)', borderRadius: 8 }}>
            <div style={{ fontWeight: 700, fontSize: 13 }}>{s.t}</div>
            <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4, lineHeight: 1.5 }}>{s.b}</div>
          </div>
        ))}
      </Modal>
    );
  }

  if (kind === 'upload') {
    return (
      <Modal title="Upload video" onClose={onClose}
        footer={<><button className="btn" onClick={onClose}>Cancel</button><button className="btn primary">Submit for QC →</button></>}>
        <div style={{ padding: 30, border: '2px dashed var(--line)', borderRadius: 12, textAlign: 'center', background: 'var(--surface-2)' }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>📁</div>
          <div style={{ fontWeight: 700, fontSize: 14 }}>Drop video here</div>
          <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 6 }}>MP4 · MOV · max 200MB · 9:16 vertical preferred</div>
          <button className="btn primary" style={{ marginTop: 14 }}>Browse files</button>
        </div>
        <div className="trust good" style={{ marginTop: 14 }}>
          <span className="ic">🛡</span> ULAMAX runs 14-point QC before brand sees your video.
        </div>
      </Modal>
    );
  }

  if (kind === 'revision_feedback') {
    return (
      <Modal title="Brand revision · 2 notes" size="lg" onClose={onClose}
        footer={<><button className="btn" onClick={onClose}>Close</button><button className="btn primary">Re-upload v3 →</button></>}>
        <div className="trust lav" style={{ marginBottom: 14 }}>
          <span className="ic">🛡</span> ULAMAX support reviewed and clarified the brand's notes. <b>No charge for this revision.</b>
        </div>
        {[
          { tc: '0:02–0:05', note: 'Hook feels rushed. Slow down delivery, hold bottle longer.', from: 'Brewbar' },
          { tc: '0:18', note: 'Add \'organic\' verbal callout — required claim.', from: 'Brewbar' },
        ].map((r, i) => (
          <div key={i} style={{ padding: 14, marginBottom: 10, border: '1px solid var(--bad-2)', background: 'var(--bad-3)', borderRadius: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 12, fontWeight: 700, color: 'var(--bad)' }}>{r.tc}</span>
              <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>From {r.from}</span>
            </div>
            <div style={{ fontSize: 13, marginTop: 6, lineHeight: 1.5 }}>{r.note}</div>
          </div>
        ))}
      </Modal>
    );
  }

  if (kind === 'rights') {
    const gig = payload;
    return (
      <Modal title="Usage rights" onClose={onClose}
        footer={<button className="btn primary" onClick={onClose}>Got it</button>}>
        <div style={{ padding: 14, background: 'var(--surface-2)', borderRadius: 10, marginBottom: 14 }}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>{gig?.title || 'Glow Serum 24'}</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 3 }}>{gig?.brand || 'Halo & Co.'}</div>
        </div>
        <div className="kv">
          <div className="k">Type</div><div className="v">Paid + Affiliate</div>
          <div className="k">Term</div><div className="v">12 months</div>
          <div className="k">Platforms</div><div className="v">TikTok · Meta · Pinterest</div>
          <div className="k">Whitelisting</div><div className="v">Yes · brand handle only</div>
          <div className="k">Exclusivity</div><div className="v">No competing serums for 30d</div>
          <div className="k">After term</div><div className="v">Rights revert to you</div>
        </div>
      </Modal>
    );
  }

  if (kind === 'withdraw') {
    return (
      <Modal title="Withdraw earnings" onClose={onClose}
        footer={<><button className="btn" onClick={onClose}>Cancel</button><button className="btn primary">Confirm withdraw →</button></>}>
        <div style={{ textAlign: 'center', padding: '10px 0 20px' }}>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 700 }}>Available to withdraw</div>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 42, fontWeight: 800, marginTop: 6 }}>${EARNINGS.available}</div>
        </div>
        <div className="field"><label>To bank account</label><input defaultValue="Visa ••4421 (Stripe Connect)" /></div>
        <div style={{ marginTop: 14, fontSize: 12, color: 'var(--ink-2)' }}>Funds clear in 2 business days. No fee for first withdrawal of the week.</div>
      </Modal>
    );
  }

  if (kind === 'browse') {
    return (
      <Modal title="Open jobs · 47 matches for you" size="lg" onClose={onClose}>
        {[
          { br: 'Petal Skincare', nm: 'Cleanser routine', pay: 175, fit: 88 },
          { br: 'Roots Café', nm: 'Local food POV', pay: 140, fit: 91 },
          { br: 'Glow Lab', nm: 'Vitamin C demo', pay: 210, fit: 84 },
        ].map((j, i) => (
          <div key={i} style={{ display: 'flex', gap: 12, padding: 12, marginBottom: 8, border: '1px solid var(--line)', borderRadius: 10, alignItems: 'center' }}>
            <div className="av peach" style={{ width: 40, height: 40 }}></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 13 }}>{j.nm}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{j.br}</div>
            </div>
            <span className="pill peach">{j.fit}% fit</span>
            <div style={{ fontFamily: 'var(--mono)', fontWeight: 700, fontSize: 14 }}>${j.pay}</div>
            <button className="btn primary sm">Apply</button>
          </div>
        ))}
      </Modal>
    );
  }

  if (kind === 'notifs') {
    return (
      <Modal title="Notifications" onClose={onClose}>
        {[
          { ic: '✓', t: 'Halo Serum approved', s: '2h ago', clr: 'good' },
          { ic: '$', t: '$240 paid → Visa ••4421', s: '4h ago', clr: 'peach' },
          { ic: '↺', t: 'Brewbar requested revision', s: '1d ago', clr: 'bad' },
          { ic: '✉', t: 'New invitation · Trail Co.', s: '1d ago', clr: 'lav' },
        ].map((n, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 0', borderBottom: i < 3 ? '1px solid var(--line)' : 'none', alignItems: 'center' }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `var(--${n.clr}-3)`, color: `var(--${n.clr})`, display: 'grid', placeItems: 'center', fontWeight: 700 }}>{n.ic}</div>
            <div style={{ flex: 1, fontSize: 13 }}>{n.t}<div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{n.s}</div></div>
          </div>
        ))}
      </Modal>
    );
  }

  if (kind === 'help') {
    return (
      <Modal title="Help & Support" onClose={onClose}>
        {["Why doesn't ULAMAX let me chat the brand?", "How is escrow protected?", "What counts as a 1st-try QC pass?", "How do I unlock Tier 3?"].map((q, i) => (
          <div key={i} style={{ padding: 12, marginBottom: 8, background: 'var(--surface-2)', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>{q} →</div>
        ))}
        <button className="btn primary" style={{ width: '100%', marginTop: 8 }}>Contact support</button>
      </Modal>
    );
  }

  if (kind === 'new_ticket') {
    return (
      <Modal title="New support ticket" onClose={onClose}
        footer={<><button className="btn" onClick={onClose}>Cancel</button><button className="btn primary">Submit ticket</button></>}>
        <div className="field"><label>What's it about?</label>
          <select><option>Brand feedback unclear</option><option>Sample didn't arrive</option><option>Payment / payout</option><option>Account / verification</option><option>Other</option></select>
        </div>
        <div className="field" style={{ marginTop: 12 }}><label>Related gig (optional)</label><select><option>None</option><option>Halo Serum 24 — Hook A</option></select></div>
        <div className="field" style={{ marginTop: 12 }}><label>Describe</label><textarea rows={4} placeholder="Tell us what's going on…" /></div>
      </Modal>
    );
  }

  if (kind === 'signout') {
    return (
      <Modal title="Sign out?" onClose={onClose}
        footer={<><button className="btn" onClick={onClose}>Cancel</button><button className="btn danger">Sign out</button></>}>
        <p style={{ margin: 0 }}>You'll need to log back in to access your dashboard, gigs, and earnings.</p>
      </Modal>
    );
  }

  return (
    <Modal title={kind.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())} onClose={onClose}
      footer={<button className="btn primary" onClick={onClose}>OK</button>}>
      <p style={{ margin: 0, color: 'var(--ink-2)' }}>This is the <b>{kind}</b> modal — placeholder. Click anywhere outside to close.</p>
    </Modal>
  );
};

export default ModalHub;
