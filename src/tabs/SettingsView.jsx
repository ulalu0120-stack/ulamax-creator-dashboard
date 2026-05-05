import { useState } from 'react';
import { Ico, ICONS } from '../components/icons.jsx';
import { ME, EARNINGS, PRICING, EQUIPMENT } from '../components/data.js';

const SettingsView = ({ onModal }) => {
  const [section, setSection] = useState('profile');

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h1>Settings</h1>
          <div className="sub">Profile, pricing, equipment, payout method, and preferences.</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 18 }}>
        <div className="card" style={{ padding: 8, height: 'fit-content', position: 'sticky', top: 80 }}>
          {[
            { k: 'profile', l: 'Profile & bio', ic: ICONS.user },
            { k: 'pricing', l: 'Pricing', ic: ICONS.cash },
            { k: 'equipment', l: 'Equipment', ic: ICONS.cam },
            { k: 'address', l: 'Address & service area', ic: ICONS.pin },
            { k: 'social', l: 'Social accounts', ic: ICONS.spark },
            { k: 'payout', l: 'Payout method', ic: ICONS.shield },
            { k: 'prefs', l: 'Notifications', ic: ICONS.bell },
            { k: 'account', l: 'Account & security', ic: ICONS.lock },
          ].map(s => (
            <button key={s.k}
              onClick={() => setSection(s.k)}
              className="nav-item"
              style={{
                background: section === s.k ? 'var(--peach-4)' : 'transparent',
                color: section === s.k ? 'var(--peach)' : 'var(--ink-2)',
                fontWeight: section === s.k ? 600 : 500
              }}>
              <Ico d={s.ic} size={14} />
              <span>{s.l}</span>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {section === 'profile' && (
            <div className="card padded">
              <h3 style={{ margin: '0 0 14px', fontSize: 15 }}>Profile & bio</h3>
              <div style={{ display: 'flex', gap: 18, alignItems: 'flex-start', marginBottom: 18 }}>
                <div className="av peach" style={{ width: 80, height: 80 }}>
                  <div className="verify">✓</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{ME.nm}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{ME.handle} · ulamax.co/c/sarahjcreates</div>
                  <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                    <button className="btn sm">Replace photo</button>
                    <button className="btn sm ghost">Remove</button>
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="field"><label>Display name</label><input defaultValue="Sarah J." /></div>
                <div className="field"><label>Handle</label><input defaultValue="sarahjcreates" /></div>
                <div className="field" style={{ gridColumn: '1 / -1' }}>
                  <label>Bio · 280 chars</label>
                  <textarea rows={3} defaultValue="Brooklyn-based UGC creator · skincare + food + lifestyle · I make hooks that convert." />
                </div>
                <div className="field"><label>Primary niche</label><select><option>Skincare</option></select></div>
                <div className="field"><label>Languages</label><input defaultValue="English, Spanish" /></div>
              </div>
            </div>
          )}

          {section === 'pricing' && (
            <>
              <div className="trust peach">
                <span className="ic">💡</span>
                <div>Your pricing helps brands match you to the right budget. ULAMAX adds escrow + QC margin on top — your number is what you receive.</div>
              </div>
              <div className="card padded">
                <h3 style={{ margin: '0 0 14px', fontSize: 15 }}>Per-deliverable rates</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  {[
                    { k: 'base', l: 'Base UGC video · 30s', v: PRICING.base, hint: 'Your standard rate per polished delivered video.' },
                    { k: 'hook', l: 'Hook only · 0–6s', v: PRICING.hookOnly, hint: 'Just the hook frame for A/B testing.' },
                    { k: 'cta', l: 'With CTA · longer', v: PRICING.withCTA, hint: 'Hook + body + CTA, 45–60s.' },
                    { k: 'wl', l: 'Whitelisting fee', v: PRICING.whitelisting, hint: 'For ad usage on TikTok/Meta.' },
                    { k: 'excl', l: 'Category exclusivity · 30d', v: PRICING.exclusivity, hint: 'No competing brands in same category.' },
                    { k: 'rush', l: 'Rush · <48h delivery', v: PRICING.rushFee, hint: 'Surcharge for tight deadlines.' },
                  ].map(r => (
                    <div key={r.k} className="field">
                      <label>{r.l}</label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, border: '1px solid var(--line)', borderRadius: 8, padding: '2px 12px', background: 'white' }}>
                        <span style={{ color: 'var(--ink-3)', fontFamily: 'var(--mono)' }}>$</span>
                        <input style={{ border: 'none', padding: '9px 0', flex: 1, fontFamily: 'var(--mono)', fontSize: 14, fontWeight: 700 }} defaultValue={r.v} />
                      </div>
                      <div className="help">{r.hint}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card padded">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <h3 style={{ margin: 0, fontSize: 15 }}>Confidence in pricing</h3>
                  <span className="pill warn"><span className="dot"></span>Moderate</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.55 }}>
                  Skincare creators in your tier average <b>$165–$240</b> per video. Your $180 base is in range. ULAMAX may suggest +/-15% on a per-brief basis.
                </div>
              </div>
            </>
          )}

          {section === 'equipment' && (
            <div className="card padded">
              <h3 style={{ margin: '0 0 6px', fontSize: 15 }}>Equipment & skills</h3>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginBottom: 14 }}>Brands filter on this — be specific.</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                {EQUIPMENT.map(e => (
                  <div key={e.k} className="field">
                    <label>{e.l}</label>
                    <input defaultValue={e.v} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === 'address' && (
            <div className="card padded">
              <h3 style={{ margin: '0 0 14px', fontSize: 15 }}>Address & service area</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="field" style={{ gridColumn: '1 / -1' }}><label>Shipping address</label><input defaultValue="123 Atlantic Ave, Brooklyn, NY 11201" /></div>
                <div className="field"><label>Service radius</label><select><option>Within 25 mi</option><option>Local only (5 mi)</option><option>Will travel · paid</option></select></div>
                <div className="field"><label>Travel willingness</label><select><option>Same-state only</option><option>National · paid</option><option>None</option></select></div>
              </div>
            </div>
          )}

          {section === 'social' && (
            <div className="card padded">
              <h3 style={{ margin: '0 0 14px', fontSize: 15 }}>Connected social accounts</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { p: 'TikTok', h: '@sarahjcreates', n: '18.4k', verified: true },
                  { p: 'Instagram', h: 'Not connected', n: '—', verified: false },
                  { p: 'YouTube Shorts', h: 'Not connected', n: '—', verified: false },
                ].map(s => (
                  <div key={s.p} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px', border: '1px solid var(--line)', borderRadius: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--surface-2)', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: 11 }}>{s.p.slice(0, 2)}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{s.p}</div>
                      <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>{s.h} {s.n !== '—' && `· ${s.n} followers`}</div>
                    </div>
                    {s.verified ? <span className="pill good"><span className="dot"></span>Verified</span> : <button className="btn sm primary">Connect</button>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === 'payout' && (
            <>
              <div className="card padded">
                <h3 style={{ margin: '0 0 14px', fontSize: 15 }}>Payout method</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 14, background: 'var(--good-3)', border: '1px solid var(--good-2)', borderRadius: 10 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: 'white', display: 'grid', placeItems: 'center', color: 'var(--good)' }}>
                    <Ico d={ICONS.shield} size={18} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 13 }}>Stripe Connect · {EARNINGS.payoutMethod}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--good)', marginTop: 2 }}>✓ Verified · Auto-payout enabled · 2-day clear time</div>
                  </div>
                  <button className="btn sm">Manage</button>
                </div>
                <div style={{ marginTop: 12, fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.55 }}>
                  Stripe handles tax forms (1099-NEC), payment processing, and dispute protection. ULAMAX doesn't store your bank details.
                </div>
              </div>
              <div className="card padded">
                <h3 style={{ margin: '0 0 14px', fontSize: 15 }}>Auto-withdraw</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>Auto-withdraw approved earnings</div>
                    <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 2 }}>Send to bank as soon as a job is approved.</div>
                  </div>
                  <button style={{ width: 42, height: 24, borderRadius: 999, background: 'var(--peach)', border: 'none', position: 'relative', cursor: 'pointer' }}>
                    <span style={{ position: 'absolute', top: 2, right: 2, width: 20, height: 20, borderRadius: '50%', background: 'white' }}></span>
                  </button>
                </div>
              </div>
            </>
          )}

          {section === 'prefs' && (
            <div className="card padded">
              <h3 style={{ margin: '0 0 14px', fontSize: 15 }}>Notifications</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  { l: 'New invitations', e: true, p: true, s: false },
                  { l: 'Brand feedback / revisions', e: true, p: true, s: true },
                  { l: 'QC results', e: true, p: true, s: false },
                  { l: 'Payout sent', e: true, p: false, s: false },
                  { l: 'Tier upgrade alerts', e: true, p: false, s: false },
                  { l: 'ULAMAX product news', e: false, p: false, s: false },
                ].map(p => (
                  <div key={p.l} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto auto', gap: 14, padding: '10px 12px', background: 'var(--surface-2)', borderRadius: 8, fontSize: 12.5, alignItems: 'center' }}>
                    <span>{p.l}</span>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--ink-3)' }}><input type="checkbox" defaultChecked={p.e} /> Email</label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--ink-3)' }}><input type="checkbox" defaultChecked={p.p} /> Push</label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--ink-3)' }}><input type="checkbox" defaultChecked={p.s} /> SMS</label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {section === 'account' && (
            <>
              <div className="card padded">
                <h3 style={{ margin: '0 0 14px', fontSize: 15 }}>Account & security</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div className="field"><label>Email</label><input defaultValue="sarah@gmail.com" /></div>
                  <div className="field"><label>Phone</label><input defaultValue="+1 (917) ••• 4421" /></div>
                </div>
                <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
                  <button className="btn">Change password</button>
                  <button className="btn">Enable 2FA</button>
                </div>
              </div>
              <div className="card padded" style={{ borderColor: 'var(--bad-2)' }}>
                <h3 style={{ margin: '0 0 8px', fontSize: 14, color: 'var(--bad)' }}>Danger zone</h3>
                <div style={{ fontSize: 12, color: 'var(--ink-2)', marginBottom: 10 }}>Pause your account or close it permanently. Your data is exportable first.</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn">Pause account</button>
                  <button className="btn danger">Close account</button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
