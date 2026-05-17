import { Search, TrendingUp, Filter, ShoppingBag, ShoppingCart, ArrowUpRight } from 'lucide-react';

export function NicheFinder() {
  return (
    <main className="flex-1 overflow-y-auto pt-24 pb-24 px-4 md:px-6 lg:px-8 max-w-[1600px] mx-auto w-full">
      <div className="mb-8">
        <h2 className="font-display-lg text-display-lg text-on-surface mb-2 font-bold tracking-tight">Niche Radar</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Discover high-demand, low-competition subcultures across marketplaces.</p>
      </div>

      <div className="glass-panel rounded-xl p-6 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row gap-4 relative z-10">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="text-on-surface-variant" size={20} />
            </div>
            <input 
              type="text" 
              className="w-full bg-surface-container-low border border-outline-variant/30 text-on-surface font-body-lg py-3 pl-12 pr-4 rounded-lg focus:ring-1 focus:ring-primary-container focus:border-primary-container outline-none transition-all placeholder:text-on-surface-variant/50" 
              placeholder="Search concepts, styles, or aesthetics..."
            />
          </div>
          <div className="flex gap-4">
            <select className="bg-surface-container-low border border-outline-variant/30 text-on-surface font-body-lg py-3 px-4 rounded-lg focus:ring-1 focus:ring-primary-container focus:border-primary-container outline-none transition-all appearance-none min-w-[140px]">
              <option>All Platforms</option>
              <option>Etsy</option>
              <option>Amazon</option>
            </select>
            <button className="px-4 py-3 bg-surface-variant border border-outline-variant text-on-surface rounded-lg font-title-md text-sm hover:bg-surface-container-high transition-colors flex items-center gap-2">
              <Filter size={18} />
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <NicheCard 
          platform="Amazon"
          title="Pastel Goth Desk Setup"
          volume="45K"
          competition="Medium"
          trend="+210%"
          keywords={["kawaii dark", "bat mousepad", "pink coffin desk"]}
          Icon={ShoppingCart}
        />
        <NicheCard 
          platform="Etsy"
          title="Fairycore Grunge"
          volume="112K"
          competition="High"
          trend="+85%"
          keywords={["moss terrarium", "tattered wings", "elf tech"]}
          Icon={ShoppingBag}
        />
        <NicheCard 
          platform="Etsy"
          title="Corporate Memphis Parody"
          volume="12K"
          competition="Low"
          trend="+450%"
          keywords={["antiwork mug", "sad geometric", "b2b irony"]}
          Icon={ShoppingBag}
        />
        <NicheCard 
          platform="Amazon"
          title="Y2K Cyber Heart"
          volume="89K"
          competition="High"
          trend="+15%"
          keywords={["chrome tribal", "barbed wire heart", "2000s tech"]}
          Icon={ShoppingCart}
        />
        <NicheCard 
          platform="Etsy"
          title="Goblincore Baking"
          volume="28K"
          competition="Low"
          trend="+125%"
          keywords={["mushroom apron", "frog chef", "swamp kitchen"]}
          Icon={ShoppingBag}
        />
        <NicheCard 
          platform="Amazon"
          title="Synthwave Fitness"
          volume="65K"
          competition="Medium"
          trend="+92%"
          keywords={["neon gym bag", "outrun water bottle", "80s workout"]}
          Icon={ShoppingCart}
        />
      </div>
    </main>
  );
}

function NicheCard({ platform, title, volume, competition, trend, keywords, Icon }: any) {
  const getCompColor = (comp: string) => {
    switch(comp.toLowerCase()) {
      case 'low': return 'text-primary-container bg-primary-container/10 border-primary-container/30';
      case 'medium': return 'text-tertiary-fixed-dim bg-tertiary-fixed-dim/10 border-tertiary-fixed-dim/30';
      case 'high': return 'text-error bg-error/10 border-error/30';
      default: return 'text-on-surface-variant bg-surface-variant border-outline-variant';
    }
  };

  return (
    <div className="glass-panel p-6 rounded-xl hover:border-primary-container/50 transition-all cursor-pointer group flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2 text-on-surface-variant font-label-caps text-xs tracking-wider uppercase mb-1">
          <Icon size={14} />
          {platform}
        </div>
        <div className="flex items-center gap-1 text-primary-fixed bg-primary-container/10 px-2 py-0.5 rounded font-code-sm text-xs">
          <TrendingUp size={12} />
          {trend}
        </div>
      </div>
      
      <h3 className="font-title-md text-title-md text-on-surface font-semibold mb-4 group-hover:text-primary-container transition-colors flex justify-between items-start">
        {title}
        <ArrowUpRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity text-primary-container shrink-0" />
      </h3>
      
      <div className="grid grid-cols-2 gap-4 mb-6 mt-auto">
        <div>
          <span className="block text-xs text-on-surface-variant mb-1 font-label-caps uppercase tracking-wider">Search Vol</span>
          <span className="font-code-sm text-sm text-on-surface">{volume}/mo</span>
        </div>
        <div>
          <span className="block text-xs text-on-surface-variant mb-1 font-label-caps uppercase tracking-wider">Competition</span>
          <span className={`font-code-sm text-xs px-2 py-0.5 rounded border inline-block ${getCompColor(competition)}`}>
            {competition}
          </span>
        </div>
      </div>
      
      <div className="pt-4 border-t border-outline-variant/30">
        <span className="block text-xs text-on-surface-variant mb-2 font-label-caps uppercase tracking-wider">Top Keywords</span>
        <div className="flex flex-wrap gap-2">
          {keywords.map((kw: string, i: number) => (
            <span key={i} className="px-2 py-1 bg-surface-container border border-outline-variant/30 text-on-surface-variant rounded text-xs">
              {kw}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
