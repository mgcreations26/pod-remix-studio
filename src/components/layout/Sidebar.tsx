import { Rocket, Palette, TrendingUp, Wand2, Settings, HelpCircle, Search } from 'lucide-react';
import type { AppTab } from '../../App';

interface SidebarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const getTabClass = (tab: AppTab) => {
    if (activeTab === tab) {
      return "bg-primary-container/10 text-primary-container border-r-2 border-primary-container py-3 px-6 flex items-center gap-3 active:scale-95 duration-150 transition-all";
    }
    return "text-on-surface-variant hover:text-on-surface py-3 px-6 flex items-center gap-3 transition-colors hover:bg-white/5 duration-200 cursor-pointer";
  };

  return (
    <nav className="hidden md:flex bg-surface/80 backdrop-blur-xl fixed left-0 top-0 h-full w-[240px] border-r border-white/10 shadow-xl shadow-primary-container/5 flex-col overflow-y-auto z-40 transition-colors duration-500">
      <div className="p-6">
        <h1 className="font-headline-lg text-headline-lg font-bold text-surface-tint tracking-tighter transition-colors duration-500">POD Architect</h1>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Creative Engine</p>
      </div>
      <button className="mx-6 mb-6 mt-2 py-3 px-4 bg-primary-container text-on-primary-container rounded font-title-md text-title-md flex items-center justify-center gap-2 neon-glow hover:bg-primary-fixed transition-colors duration-500">
        <Rocket size={20} className="fill-on-primary-container" />
        Launch New Project
      </button>
      <ul className="flex-1 px-0 space-y-1">
        <li>
          <a className={getTabClass('creative')} onClick={(e) => { e.preventDefault(); setActiveTab('creative') }} href="#">
            <Palette size={20} />
            <span className="font-title-md text-title-md">Creative Studio</span>
          </a>
        </li>
        <li>
          <a className={getTabClass('growth')} onClick={(e) => { e.preventDefault(); setActiveTab('growth') }} href="#">
            <TrendingUp size={20} strokeWidth={activeTab === 'growth' ? 3 : 2} />
            <span className="font-title-md text-title-md">Growth & Optimization</span>
          </a>
        </li>
        <li>
          <a className={getTabClass('remix')} onClick={(e) => { e.preventDefault(); setActiveTab('remix') }} href="#">
            <Wand2 size={20} />
            <span className="font-title-md text-title-md">Remix Studio</span>
          </a>
        </li>
        <li>
          <a className={getTabClass('niche')} onClick={(e) => { e.preventDefault(); setActiveTab('niche') }} href="#">
            <Search size={20} />
            <span className="font-title-md text-title-md">Niche Finder</span>
          </a>
        </li>
      </ul>
      <div className="p-4 border-t border-white/10 mt-auto">
        <ul className="space-y-1">
          <li>
            <a className="text-on-surface-variant hover:text-on-surface py-2 px-4 flex items-center gap-3 transition-colors rounded hover:bg-white/5" href="#">
              <Settings size={18} />
              <span className="font-body-sm text-body-sm">Settings</span>
            </a>
          </li>
          <li>
            <a className="text-on-surface-variant hover:text-on-surface py-2 px-4 flex items-center gap-3 transition-colors rounded hover:bg-white/5" href="#">
              <HelpCircle size={18} />
              <span className="font-body-sm text-body-sm">Support</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
