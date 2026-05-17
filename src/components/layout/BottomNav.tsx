import { Palette, TrendingUp, Wand2, Search } from 'lucide-react';
import type { AppTab } from '../../App';

interface BottomNavProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

export function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const getItemClass = (tab: AppTab) => {
    return activeTab === tab ? "text-primary-container" : "text-on-surface-variant hover:text-on-surface";
  };

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-xl border-t border-white/5 pb-safe z-50 transition-colors duration-500">
      <ul className="flex justify-around items-center h-16">
        <li>
          <a className={`flex flex-col items-center justify-center w-full h-full ${getItemClass('creative')} transition-colors`} onClick={(e) => { e.preventDefault(); setActiveTab('creative') }} href="#">
            <Palette size={20} />
            <span className="font-label-caps text-[10px] mt-1 tracking-widest uppercase">Creative</span>
          </a>
        </li>
        <li>
          <a className={`flex flex-col items-center justify-center w-full h-full ${getItemClass('growth')} transition-colors`} onClick={(e) => { e.preventDefault(); setActiveTab('growth') }} href="#">
            <TrendingUp size={20} strokeWidth={activeTab === 'growth' ? 3 : 2} />
            <span className="font-label-caps text-[10px] mt-1 tracking-widest uppercase">Growth</span>
          </a>
        </li>
        <li>
          <a className={`flex flex-col items-center justify-center w-full h-full ${getItemClass('remix')} transition-colors`} onClick={(e) => { e.preventDefault(); setActiveTab('remix') }} href="#">
            <Wand2 size={20} />
            <span className="font-label-caps text-[10px] mt-1 tracking-widest uppercase">Remix</span>
          </a>
        </li>
        <li>
          <a className={`flex flex-col items-center justify-center w-full h-full ${getItemClass('niche')} transition-colors`} onClick={(e) => { e.preventDefault(); setActiveTab('niche') }} href="#">
            <Search size={20} />
            <span className="font-label-caps text-[10px] mt-1 tracking-widest uppercase">Niches</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
