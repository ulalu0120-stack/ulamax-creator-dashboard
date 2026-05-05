import { Ico, ICONS } from '../components/icons.jsx';
import { VERIFICATION } from '../components/data.js';

const VerificationView = ({ onModal }) => {
  const verifiedCount = VERIFICATION.filter(v => v.state === 'verified').length;
  const pct = Math.round((verifiedCount / VERIFICATION.length) * 100);

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Verification</h1>
          <div className="sub">Verified creators get matched to <b>3.4× more invitations</b> and qualify for higher-tier brands.</div>
        </div>
      </div>

      <div className="card padded" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 18, alignItems: 'center', background: 'linear-gradient(135deg, var(--good-3), white)', borderColor: 'var(--good-2)' }}>
        <div style={{
          width: 64, height: 64, borderRadius: '50%',
          background: `conic-gradient(var(--good) 0 ${pct}%, var(--surface-2) ${pct}% 100%)`,
          display: 'grid', placeItems: 'center'
        }}>
          <div style={{ width: 54, height: 54, borderRadius: '50%', background: 'white', display: 'grid', placeItems: 'center', fontWeight: 800, color: 'var(--good)', fontFamily: 'var(--mono)' }}>{pct}%</div>
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Trusted creator status · {verifiedCount} of {VERIFICATION.length} verified</div>
          <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 4 }}>Complete the remaining {VERIFICATION.length - verifiedCount} to unlock <b>Tier 3</b> brand pools.</div>
        </div>
        <button className="btn primary">Continue verification →</button>
      </div>

      <div className="card">
        <div className="card-body" style={{ padding: 0 }}>
          {VERIFICATION.map((v, i) => (
            <div key={v.k} style={{
              display: 'grid', gridTemplateColumns: 'auto 1fr auto auto', gap: 16,
              padding: '16px 20px', borderBottom: i < VERIFICATION.length - 1 ? '1px solid var(--line)' : 'none', alignItems: 'center'
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: v.state === 'verified' ? 'var(--good-3)' : 'var(--warn-3)',
                color: v.state === 'verified' ? 'var(--good)' : 'var(--warn)',
                display: 'grid', placeItems: 'center'
              }}>
                <Ico d={v.state === 'verified' ? ICONS.check : ICONS.clock} size={16} />
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13.5 }}>{v.l}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 3 }}>{v.v}</div>
              </div>
              <div style={{ fontSize: 11, color: 'var(--ink-3)', textAlign: 'right' }}>
                {v.ts && `Verified ${v.ts}`}
              </div>
              {v.state === 'verified' ? (
                <span className="pill good"><span className="dot"></span>Verified</span>
              ) : (
                <button className="btn sm primary">Complete →</button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="trust lav">
        <span className="ic">🛡</span>
        <div>
          <b>Why we verify so much.</b> ULAMAX brands trust the platform because every creator is real, verified, and accountable. This is how we keep avg pay 2.1× higher than open marketplaces.
        </div>
      </div>
    </div>
  );
};

export default VerificationView;
