import { Ico, ICONS } from './icons.jsx';
import { NAV, ME, EARNINGS } from './data.js';

export const Sidebar = ({ active, onNav, onModal }) => (
  <aside className="side">
    <div className="brand">
      <div className="brand-mark">U</div>
      <div className="brand-name">ulamax<span className="star">✦</span></div>
    </div>

    <div className="side-me">
      <div className="av-ring"><i></i></div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="nm">{ME.nm}</div>
        <div className="sub"><span className="check">✓</span>{ME.tier}</div>
        <div className="rating">★ <b>{ME.rating}</b> · {ME.ratingCount} reviews</div>
      </div>
    </div>

    {NAV.map(g => (
      <div className="nav-group" key={g.grp}>
        <div className="nav-label">{g.grp}</div>
        {g.items.map(it => (
          <button
            key={it.k}
            className={`nav-item ${active === it.k ? 'active' : ''}`}
            onClick={() => onNav(it.k)}
          >
            <Ico d={ICONS[it.ic]} />
            <span>{it.n}</span>
            {it.badge && <span className="badge">{it.badge}</span>}
            {it.newPill && <span className="new-pill">NEW</span>}
          </button>
        ))}
      </div>
    ))}

    <button className="nav-item signout" onClick={() => onModal('signout')}>
      <Ico d={ICONS.signout} />
      <span>Sign out</span>
    </button>

    <div className="side-foot">ulamax · v2.4</div>
  </aside>
);

export const Topbar = ({ tabName, onModal }) => (
  <div className="topbar">
    <div className="crumb">
      <span>Creator</span>
      <span>/</span>
      <span className="now">{tabName}</span>
    </div>

    <div className="search">
      <Ico d={ICONS.search} size={14} />
      <span>Search jobs, brands, payouts…</span>
      <span className="kbd">⌘K</span>
    </div>

    <div className="top-actions">
      <button className="icon-btn" onClick={() => onModal('notifs')} aria-label="Notifications">
        <Ico d={ICONS.bell} />
        <span className="notif-dot"></span>
      </button>
      <button className="btn ghost sm" onClick={() => onModal('help')}>
        <Ico d={ICONS.help} size={14} />
        Help
      </button>
      <button className="btn primary" onClick={() => onModal('browse')}>
        Browse open jobs
      </button>
    </div>
  </div>
);
