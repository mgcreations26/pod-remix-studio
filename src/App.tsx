import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { BottomNav } from './components/layout/BottomNav';
import { Dashboard } from './components/dashboard/Dashboard';
import { RemixStudio } from './components/dashboard/RemixStudio';
import { CreativeStudio } from './components/dashboard/CreativeStudio';
import { NicheFinder } from './components/dashboard/NicheFinder';

export type AppTab = 'creative' | 'growth' | 'remix' | 'niche';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('niche');

  return (
    <div className={`flex bg-background text-on-background min-h-screen overflow-hidden ${activeTab === 'remix' ? 'theme-remix' : ''} transition-colors duration-500`}>
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 md:ml-[240px] flex flex-col h-screen overflow-hidden relative">
        {/* Ambient Background Glow */}
        <div className="absolute top-0 left-1/4 w-1/2 h-96 bg-primary-container/10 rounded-full blur-[120px] -z-10 pointer-events-none transition-colors duration-500"></div>
        <Topbar />
        
        {activeTab === 'growth' && <Dashboard />}
        {activeTab === 'remix' && <RemixStudio />}
        {activeTab === 'creative' && <CreativeStudio />}
        {activeTab === 'niche' && <NicheFinder />}

      </div>
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

