import { Sparkles, Copy, Radar, TrendingUp, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export function Dashboard() {
  return (
    <main className="flex-1 overflow-y-auto pt-24 pb-24 px-4 md:px-6 lg:px-8 max-w-[1600px] mx-auto w-full">
      <div className="mb-8">
        <h2 className="font-display-lg text-display-lg text-on-surface mb-2 font-bold tracking-tight">Market Engine</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Real-time optimization and trend analysis for Q4 scaling.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Etsy AI Optimizer */}
        <div className="col-span-1 md:col-span-8 glass-panel rounded-xl p-6 relative overflow-hidden flex flex-col">
          <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary-container/10 rounded-full blur-3xl"></div>
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-tertiary-container/20 flex items-center justify-center text-tertiary-fixed-dim">
                <Sparkles size={20} className="fill-tertiary-fixed-dim" />
              </div>
              <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-semibold">Etsy AI Optimizer</h3>
            </div>
            <span className="px-3 py-1 bg-surface-variant border border-outline-variant rounded font-label-caps text-label-caps text-on-surface-variant tracking-wider">v2026.4</span>
          </div>

          <div className="space-y-4 mb-6 flex-1">
            <div>
              <label className="block font-body-sm text-body-sm text-on-surface-variant mb-2">Target Concept</label>
              <input 
                className="w-full bg-surface-container-high border-0 border-b-2 border-outline-variant text-on-surface font-body-lg py-3 px-4 focus:ring-0 focus:border-primary-container focus:bg-surface-container transition-all outline-none" 
                type="text" 
                defaultValue="Neon Synthwave Cat Coffee Mug"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-body-sm text-body-sm text-on-surface-variant mb-2">Primary Intent</label>
                <select className="w-full bg-surface-container-high border-0 border-b-2 border-outline-variant text-on-surface font-body-lg py-3 px-4 focus:ring-0 focus:border-primary-container outline-none">
                  <option>Gifting (Conversational)</option>
                  <option>Self-Expression</option>
                  <option>Utility/Humor</option>
                </select>
              </div>
              <div>
                <label className="block font-body-sm text-body-sm text-on-surface-variant mb-2">Algorithm Target</label>
                <select className="w-full bg-surface-container-high border-0 border-b-2 border-outline-variant text-on-surface font-body-lg py-3 px-4 focus:ring-0 focus:border-primary-container outline-none">
                  <option>Long-Tail Keyword</option>
                  <option>High Volume Broad</option>
                </select>
              </div>
            </div>
          </div>

          <div className="border border-outline-variant/50 rounded-lg p-5 bg-surface-container-low/50 relative mt-4">
            <div className="absolute -top-3 left-4 bg-surface px-2 font-label-caps text-label-caps text-primary-container text-glow uppercase">Generated Metadata</div>
            
            <div className="mb-4">
              <span className="block font-body-sm text-body-sm text-on-surface-variant mb-1">Optimized Title</span>
              <p className="font-title-md text-title-md text-on-surface font-medium leading-[1.4]">Retro 80s Neon Cat Mug, Cyberpunk Coffee Cup Gift for Gamer Boyfriend, Vaporwave Aesthetic Desk Decor, Synthwave Kitty Tea Mug</p>
            </div>
            
            <div>
              <span className="block font-body-sm text-body-sm text-on-surface-variant mb-2">High-Conversion Tags</span>
              <div className="flex flex-wrap gap-2">
                {['neon cat mug', 'cyberpunk gift', 'gamer boyfriend', 'vaporwave aesthetic', 'synthwave decor'].map(tag => (
                  <span key={tag} className="px-2 py-1 bg-surface-variant text-on-surface rounded font-code-sm text-code-sm border border-outline-variant/30">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-4">
            <button className="px-6 py-2 border border-outline-variant text-on-surface rounded font-title-md text-title-md font-medium hover:border-on-surface transition-colors">
              Refine
            </button>
            <button className="px-6 py-2 bg-primary-container text-on-primary-container rounded font-title-md text-title-md font-semibold neon-glow hover:bg-primary-fixed transition-colors flex items-center gap-2">
              <Copy size={18} />
              Copy All
            </button>
          </div>
        </div>

        {/* Amazon Micro-Niches */}
        <div className="col-span-1 md:col-span-4 glass-panel rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-semibold">Amazon Micro-Niches</h3>
            <Radar className="text-surface-tint" size={24} />
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-6">Surging subcultures detected in the last 72 hours.</p>
          
          <div className="space-y-4 flex-1">
            <NicheItem 
              title="Gothic-Luxury Desk" 
              metric="+312%" 
              progress={85} 
              colorClass="bg-primary-container"
              textClass="text-primary-fixed group-hover:text-primary-container"
              keywords="obsidian, matte black, dark academia tech"
              Icon={TrendingUp}
            />
            <NicheItem 
              title="Pastel Retro-Futurism" 
              metric="+184%" 
              progress={65} 
              colorClass="bg-tertiary-fixed-dim"
              textClass="text-tertiary-fixed-dim"
              keywords="90s anime, soft grid, lo-fi apparel"
              Icon={TrendingUp}
            />
            <NicheItem 
              title="Botanical Cybernetics" 
              metric="+42%" 
              progress={40} 
              colorClass="bg-secondary-fixed-dim"
              textClass="text-secondary-fixed-dim"
              keywords="circuit tree, nature tech, solarpunk art"
              Icon={ArrowRight}
            />
          </div>
        </div>

        {/* Market Velocity Chart */}
        <div className="col-span-1 md:col-span-12 glass-panel rounded-xl p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-semibold">Market Velocity</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Demand signals across interconnected platforms.</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 bg-surface-variant text-on-surface rounded font-code-sm text-code-sm border border-outline-variant">7D</button>
              <button className="px-3 py-1 bg-primary-container/20 text-primary-container rounded font-code-sm text-code-sm border border-primary-container/50">30D</button>
              <button className="px-3 py-1 bg-surface-variant text-on-surface rounded font-code-sm text-code-sm border border-outline-variant">90D</button>
            </div>
          </div>
          
          <VelocityChart />
        </div>

      </div>
    </main>
  );
}

function NicheItem({ title, metric, progress, colorClass, textClass, keywords, Icon }: any) {
  return (
    <div className={`p-4 rounded-lg border border-outline-variant/30 bg-surface-container-low/30 hover:border-white/20 transition-colors group cursor-pointer`}>
      <div className="flex justify-between items-start mb-3">
        <h4 className={`font-title-md text-title-md font-medium text-on-surface transition-colors ${textClass.replace('text-', 'group-hover:text-')}`}>{title}</h4>
        <div className={`flex items-center gap-1 ${textClass} font-semibold`}>
          <Icon size={16} />
          <span className="font-code-sm text-code-sm">{metric}</span>
        </div>
      </div>
      <div className="w-full bg-surface-variant h-1.5 rounded-full overflow-hidden mb-3">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={`h-full ${colorClass}`} 
        />
      </div>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Keywords: {keywords}</p>
    </div>
  )
}

function VelocityChart() {
  const bars = [30, 45, 60, 50, 85, 75, 95];
  
  return (
    <div className="h-64 w-full relative flex items-end gap-3 border-b border-l border-outline-variant/30 pb-4 pl-4 pt-8 ml-8">
      {/* Y-Axis Labels */}
      <div className="absolute -left-10 top-0 bottom-4 flex flex-col justify-between text-on-surface-variant font-code-sm text-code-sm pr-2">
        <span>High</span>
        <span>Med</span>
        <span>Low</span>
      </div>

      {/* Grid Lines */}
      <div className="absolute left-4 right-0 top-1/2 border-t border-outline-variant/20 border-dashed"></div>
      <div className="absolute left-4 right-0 top-1/4 border-t border-outline-variant/20 border-dashed"></div>
      <div className="absolute left-4 right-0 top-3/4 border-t border-outline-variant/20 border-dashed"></div>

      {/* Bar Data Elements */}
      {bars.map((h, i) => (
        <motion.div 
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ duration: 1, delay: i * 0.1, ease: 'backOut' }}
          className={`flex-1 rounded-t border-t-2 border-primary-container relative group ${h > 80 ? 'bg-gradient-to-t from-primary-container/10 to-primary-container/80 neon-glow' : 'bg-gradient-to-t from-primary-container/10 to-primary-container/50'}`}
        >
          {i === 2 && (
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-surface border border-primary-container px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity font-code-sm text-code-sm text-primary-container whitespace-nowrap z-10 shadow-lg shadow-primary-container/20">
              Trending Event
            </div>
          )}
        </motion.div>
      ))}

      {/* Secondary Trend Line Overlay */}
      <svg className="absolute top-0 left-4 right-0 bottom-4 w-[calc(100%-1rem)] h-[calc(100%-1rem)] pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
        <motion.path 
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          d="M0,80 Q20,70 30,50 T60,40 T100,20" 
          fill="none" 
          stroke="#d4bbff" 
          strokeDasharray="4 4" 
          strokeWidth="2" 
          vectorEffect="non-scaling-stroke" 
        />
        <motion.circle 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5 }}
          cx="100" cy="20" fill="#d4bbff" r="1.5" 
        />
      </svg>
      
      {/* X-Axis Legend */}
      <div className="absolute -bottom-8 left-4 right-0 flex justify-between text-on-surface-variant font-code-sm text-code-sm">
        <span>W1</span>
        <span>W2</span>
        <span>W3</span>
        <span>W4</span>
      </div>
    </div>
  );
}
