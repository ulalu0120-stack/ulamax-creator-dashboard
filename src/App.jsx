import { useState } from 'react';
import { Sidebar, Topbar } from './components/Shell.jsx';
import ModalHub from './components/ModalHub.jsx';
import { NAV } from './components/data.js';
import DashboardView from './tabs/DashboardView.jsx';
import GigsView from './tabs/GigsView.jsx';
import EarningsView from './tabs/EarningsView.jsx';
import SupportView from './tabs/SupportView.jsx';
import SettingsView from './tabs/SettingsView.jsx';
import VerificationView from './tabs/VerificationView.jsx';
import { VideosView, ScheduleView, MediaKitView, CreativeLabView, GrowthView } from './tabs/OtherViews.jsx';

const App = () => {
  const [tab, setTab] = useState('dashboard');
  const [modal, setModal] = useState(null);

  const openModal = (kind, payload) => setModal({ kind, payload });
  const closeModal = () => setModal(null);

  const tabName = NAV.flatMap(g => g.items).find(t => t.k === tab)?.n || 'Dashboard';

  return (
    <div className="app">
      <Sidebar active={tab} onNav={setTab} onModal={openModal} />
      <div className="main">
        <Topbar tabName={tabName} onModal={openModal} />
        {tab === 'dashboard' && <DashboardView onTab={setTab} onModal={openModal} />}
        {tab === 'gigs' && <GigsView onModal={openModal} />}
        {tab === 'videos' && <VideosView onModal={openModal} />}
        {tab === 'messages' && <SupportView onModal={openModal} />}
        {tab === 'schedule' && <ScheduleView />}
        {tab === 'earnings' && <EarningsView onModal={openModal} />}
        {tab === 'verification' && <VerificationView onModal={openModal} />}
        {tab === 'media-kit' && <MediaKitView />}
        {tab === 'creative-lab' && <CreativeLabView />}
        {tab === 'growth' && <GrowthView />}
        {tab === 'settings' && <SettingsView onModal={openModal} />}
      </div>
      <ModalHub modal={modal} onClose={closeModal} />
    </div>
  );
};

export default App;
