import { CREATOR_LEVEL } from './data.js';

const JourneyTrack = ({ stops, currentIdx }) => (
  <div style={{ position: 'relative', marginTop: 10, marginBottom: 4 }}>
    <div style={{
      position: 'absolute', left: 14, right: 14, top: 11, height: 2,
      background: 'var(--line)', borderRadius: 2, zIndex: 0
    }}></div>
    <div style={{
      position: 'absolute', left: 14, top: 11, height: 2,
      width: `calc(${(currentIdx / (stops.length - 1)) * 100}% - 14px + ${currentIdx === 0 ? 0 : 14}px)`,
      background: 'var(--lav)', borderRadius: 2, zIndex: 0
    }}></div>
    <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: `repeat(${stops.length}, 1fr)`, zIndex: 1 }}>
      {stops.map((s, i) => {
        const done = i < currentIdx;
        const here = i === currentIdx;
        const future = i > currentIdx;
        return (
          <div key={s.l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7 }}>
            <div style={{
              width: here ? 24 : 20, height: here ? 24 : 20,
              borderRadius: '50%',
              background: done ? 'var(--lav)' : 'white',
              border: done ? 'none' : here ? '2px solid var(--lav)' : '1.5px solid var(--ink-4)',
              boxShadow: here ? '0 0 0 4px var(--lav-4)' : 'none',
              display: 'grid', placeItems: 'center',
              transition: 'all 0.2s',
            }}>
              {done && <span style={{ color: 'white', fontSize: 10, fontWeight: 800 }}>✓</span>}
              {here && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--lav)' }}></span>}
            </div>
            <div style={{
              fontSize: 10.5,
              fontWeight: here ? 700 : 600,
              color: future ? 'var(--ink-3)' : here ? 'var(--ink)' : 'var(--ink-2)',
              textAlign: 'center', lineHeight: 1.3,
              maxWidth: 78,
            }}>
              {s.l}
              {s.sub && <div style={{ fontSize: 9.5, fontWeight: 500, color: 'var(--ink-3)', marginTop: 1 }}>{s.sub}</div>}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export const TaskLevelCard = ({ onTab }) => {
  const stops = [
    { l: 'Newbie', sub: 'Verified' },
    { l: 'Rising', sub: '1st campaign' },
    { l: 'Creator', sub: "You're here" },
    { l: 'Star', sub: 'Top tier' },
  ];
  const currentIdx = 2;
  return (
    <div className="card padded" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <div style={{ fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 700 }}>Your path</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
            <h3 className="serif" style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: '-0.015em' }}>Creator</h3>
            <span style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>stage 3 of 4</span>
          </div>
        </div>
        <span className="more" style={{ cursor: 'pointer' }} onClick={() => onTab && onTab('verification')}>Roadmap →</span>
      </div>

      <JourneyTrack stops={stops} currentIdx={currentIdx} />

      <div style={{
        marginTop: 14, padding: '12px 14px',
        background: 'var(--surface-cool)', borderRadius: 10,
        display: 'grid', gridTemplateColumns: '1fr auto', gap: 10, alignItems: 'center'
      }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 10.5, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 700 }}>Next milestone · Star</div>
          <div style={{ fontSize: 13, color: 'var(--ink)', marginTop: 3, fontWeight: 600 }}>Complete 5 more campaigns to advance</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
            <div className="bar" style={{ flex: 1, height: 5 }}><i style={{ width: '40%', background: 'var(--lav)' }}></i></div>
            <div style={{ fontSize: 11, color: 'var(--ink-2)', fontWeight: 600, fontFamily: 'var(--mono)' }}>2 / 5</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const CreatorLevelCard = ({ onTab }) => {
  const stops = [
    { l: 'T1', sub: '×1.0' },
    { l: 'T2', sub: '×1.0' },
    { l: 'T3', sub: '×1.35' },
    { l: 'T4', sub: '×1.6' },
  ];
  const currentIdx = 1;
  const cl = CREATOR_LEVEL;

  return (
    <div className="card padded" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <div style={{ fontSize: 10.5, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 700 }}>Pay rate</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
            <h3 className="serif" style={{ margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: '-0.015em' }}>{cl.current}</h3>
            <span style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>×{cl.priceMultiplier.toFixed(2)} base rate</span>
          </div>
        </div>
        <span className="more" style={{ cursor: 'pointer' }} onClick={() => onTab && onTab('earnings')}>Details →</span>
      </div>

      <JourneyTrack stops={stops} currentIdx={currentIdx} />

      <div style={{
        marginTop: 14, padding: '12px 14px',
        background: 'var(--surface-cool)', borderRadius: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 10.5, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-3)', fontWeight: 700 }}>To reach T3</div>
          <div style={{ fontSize: 11, color: 'var(--lav)', fontWeight: 700 }}>+35% pay</div>
        </div>
        <div style={{ fontSize: 11.5, color: 'var(--ink-2)', marginTop: 6, lineHeight: 1.5 }}>
          {cl.metRequirements} of {cl.totalRequirements} requirements met. Need 8 jobs, 90% on-time, 80% QC pass.
        </div>
      </div>
    </div>
  );
};
