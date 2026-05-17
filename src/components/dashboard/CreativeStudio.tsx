import { Image as ImageIcon, Type, Square, Layers, Download, Plus, Minus, MousePointer2, Move, Undo, Redo } from 'lucide-react';

export function CreativeStudio() {
  return (
    <main className="flex-1 overflow-hidden pt-20 pb-4 px-4 md:px-6 lg:px-8 max-w-[1600px] mx-auto w-full h-full flex flex-col relative z-10">
       <div className="mb-4 flex items-center justify-between shrink-0">
        <div>
          <h2 className="font-display-lg text-display-lg text-on-surface mb-1 font-bold tracking-tight">Creative Studio</h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">Design, arrange, and prepare assets for print.</p>
        </div>
        <div className="flex gap-3">
            <div className="flex border border-outline-variant/50 rounded overflow-hidden">
                <button className="p-2 bg-surface-container-low text-on-surface-variant hover:bg-surface-variant hover:text-on-surface transition-colors" title="Undo">
                    <Undo size={18} />
                </button>
                <div className="w-px bg-outline-variant/50"></div>
                <button className="p-2 bg-surface-container-low text-on-surface-variant hover:bg-surface-variant hover:text-on-surface transition-colors" title="Redo">
                    <Redo size={18} />
                </button>
            </div>
            
            <button className="px-5 py-2 bg-primary-container text-on-primary-container rounded font-title-md text-title-md font-semibold neon-glow hover:bg-primary-fixed transition-colors flex items-center gap-2">
              <Download size={18} />
              Export Ready
            </button>
        </div>
      </div>

      <div className="flex-1 flex gap-4 min-h-0 relative">
        {/* Toolbar */}
        <div className="w-16 glass-panel rounded-xl flex flex-col items-center py-4 gap-3 shrink-0 shadow-lg relative z-20">
           <ToolButton icon={<MousePointer2 size={20} />} label="Select" active />
           <ToolButton icon={<Move size={20} />} label="Pan" />
           <div className="w-8 h-px bg-outline-variant/30 my-1"></div>
           <ToolButton icon={<ImageIcon size={20} />} label="Assets" />
           <ToolButton icon={<Type size={20} />} label="Text" />
           <ToolButton icon={<Square size={20} />} label="Shapes" />
           <div className="w-8 h-px bg-outline-variant/30 my-1"></div>
           <ToolButton icon={<Layers size={20} />} label="Layers" />
        </div>

        {/* Canvas Area */}
        <div className="flex-1 glass-panel rounded-xl overflow-hidden relative border border-outline-variant/30 flex items-center justify-center bg-[#0c0e10]/80 shadow-inner group">
           {/* Canvas Background Grid/Dots */}
           <div className="absolute inset-0 opacity-20 pointer-events-none" style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)',
              backgroundSize: '32px 32px'
           }}></div>

           {/* The T-Shirt / Mug Mockup Area */}
           <div className="relative w-full max-w-xl aspect-[3/4] bg-surface-bright/20 rounded-lg shadow-2xl border border-white/5 flex items-center justify-center overflow-hidden z-10 backdrop-blur-sm transition-transform duration-300">
               {/* Print Area Indicator */}
               <div className="absolute w-[80%] h-[85%] border-2 border-primary-container/20 border-dashed rounded-sm pointer-events-none flex items-center justify-center">
                  <span className="text-primary-container/30 font-label-caps text-label-caps absolute bottom-4 tracking-widest uppercase">Print Area (14" x 16")</span>
               </div>
               
               {/* Selected asset placeholder */}
               <div className="relative cursor-move translate-y-[-10%]">
                 <div className="absolute -inset-2 border border-primary-container opacity-100 z-20">
                    <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-surface border border-primary-container cursor-nwse-resize" />
                    <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-surface border border-primary-container cursor-nesw-resize" />
                    <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-surface border border-primary-container cursor-nesw-resize" />
                    <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-surface border border-primary-container cursor-nwse-resize" />
                    {/* Rotate handle */}
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-3 h-3 bg-surface border border-primary-container rounded-full cursor-grab" />
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-0.5 h-4 bg-primary-container" />
                 </div>
                 <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" alt="Abstract Asset" className="w-[320px] h-[320px] object-cover mix-blend-screen brightness-125 contrast-125" />
                 <div className="absolute inset-0 bg-primary-container mix-blend-overlay opacity-20 pointer-events-none"></div>
               </div>
           </div>

           {/* Zoom Controls */}
           <div className="absolute bottom-4 right-4 flex glass-panel rounded-lg overflow-hidden border border-outline-variant/30 z-20 shadow-lg">
              <button className="p-2 hover:bg-surface-variant text-on-surface-variant hover:text-on-surface transition-colors"><Minus size={18} /></button>
              <div className="p-2 px-3 font-code-sm text-code-sm text-on-surface border-x border-outline-variant/30 flex items-center justify-center bg-surface-container-low/50"> 100% </div>
              <button className="p-2 hover:bg-surface-variant text-on-surface-variant hover:text-on-surface transition-colors"><Plus size={18} /></button>
           </div>
        </div>

        {/* Properties Panel */}
        <div className="w-80 glass-panel rounded-xl flex flex-col shrink-0 overflow-y-auto shadow-lg relative z-20 hidden lg:flex">
            <div className="p-4 border-b border-outline-variant/30 bg-surface/40 sticky top-0 backdrop-blur-md z-10 flex items-center justify-between">
               <h3 className="font-title-md text-title-md font-semibold text-on-surface">Properties</h3>
               <span className="font-label-caps text-label-caps text-primary-container bg-primary-container/10 px-2 py-0.5 rounded">LAYER 1</span>
            </div>
            
            <div className="p-5 space-y-8">
                <div>
                    <label className="block font-label-caps text-label-caps text-on-surface-variant mb-3 tracking-widest uppercase">Transform</label>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-surface-container-low rounded border border-outline-variant/30 p-2.5 flex items-center focus-within:border-primary-container focus-within:bg-surface-container transition-colors">
                            <span className="font-code-sm text-on-surface-variant mr-3 opacity-50 select-none">X</span>
                            <input type="text" className="bg-transparent w-full font-code-sm text-on-surface outline-none" defaultValue="120" />
                        </div>
                        <div className="bg-surface-container-low rounded border border-outline-variant/30 p-2.5 flex items-center focus-within:border-primary-container focus-within:bg-surface-container transition-colors">
                            <span className="font-code-sm text-on-surface-variant mr-3 opacity-50 select-none">Y</span>
                            <input type="text" className="bg-transparent w-full font-code-sm text-on-surface outline-none" defaultValue="240" />
                        </div>
                        <div className="bg-surface-container-low rounded border border-outline-variant/30 p-2.5 flex items-center focus-within:border-primary-container focus-within:bg-surface-container transition-colors">
                            <span className="font-code-sm text-on-surface-variant mr-3 opacity-50 select-none">W</span>
                            <input type="text" className="bg-transparent w-full font-code-sm text-on-surface outline-none" defaultValue="320" />
                        </div>
                        <div className="bg-surface-container-low rounded border border-outline-variant/30 p-2.5 flex items-center focus-within:border-primary-container focus-within:bg-surface-container transition-colors">
                            <span className="font-code-sm text-on-surface-variant mr-3 opacity-50 select-none">H</span>
                            <input type="text" className="bg-transparent w-full font-code-sm text-on-surface outline-none" defaultValue="320" />
                        </div>
                        <div className="bg-surface-container-low rounded border border-outline-variant/30 p-2.5 flex items-center col-span-2 focus-within:border-primary-container focus-within:bg-surface-container transition-colors">
                            <span className="font-code-sm text-on-surface-variant mr-3 opacity-50 select-none">R</span>
                            <input type="text" className="bg-transparent w-full font-code-sm text-on-surface outline-none" defaultValue="0°" />
                        </div>
                    </div>
                </div>

                <div className="w-full h-px bg-outline-variant/30"></div>

                <div>
                    <label className="block font-label-caps text-label-caps text-on-surface-variant mb-3 tracking-widest uppercase">Appearance</label>
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="font-body-sm text-body-sm text-on-surface-variant">Blend Mode</span>
                            </div>
                            <select defaultValue="Screen" className="w-full bg-surface-container-low border border-outline-variant/30 rounded text-on-surface font-body-sm py-2.5 px-3 focus:ring-0 focus:border-primary-container outline-none transition-colors appearance-none">
                                <option>Normal</option>
                                <option>Screen</option>
                                <option>Multiply</option>
                                <option>Overlay</option>
                                <option>Color Dodge</option>
                            </select>
                        </div>

                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="font-body-sm text-body-sm text-on-surface-variant">Opacity</span>
                                <span className="font-code-sm text-code-sm text-primary-container">100%</span>
                            </div>
                            <input type="range" className="w-full accent-primary-container" min="0" max="100" defaultValue="100" />
                        </div>
                    </div>
                </div>

                <div className="w-full h-px bg-outline-variant/30"></div>

                <div>
                    <label className="block font-label-caps text-label-caps text-on-surface-variant mb-3 tracking-widest uppercase">Effects</label>
                    <button className="w-full py-2.5 border border-dashed border-outline-variant text-primary-container font-title-md text-sm rounded hover:bg-primary-container/10 transition-colors flex items-center justify-center gap-2">
                        <Plus size={16} /> Add Effect
                    </button>
                    
                    <div className="mt-3 space-y-2">
                        {/* Selected Effect */}
                        <div className="bg-surface-container-low border border-primary-container/30 rounded p-3 relative group">
                            <div className="flex items-center justify-between mb-2">
                                <span className="font-body-sm text-on-surface font-medium flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-primary-container neon-glow"></div>
                                    Neon Glow
                                </span>
                                <button className="text-on-surface-variant hover:text-error transition-colors opacity-0 group-hover:opacity-100"><Minus size={14}/></button>
                            </div>
                            <div className="flex items-center gap-3">
                                <input type="range" className="flex-1 accent-primary-container h-1" min="0" max="100" defaultValue="45" />
                                <span className="font-code-sm text-code-sm text-on-surface-variant w-6 text-right">45</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
      </div>
    </main>
  );
}

function ToolButton({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
    return (
        <button className={`p-2.5 rounded flex flex-col items-center gap-1 transition-all group relative ${active ? 'bg-primary-container/20 text-primary-container shadow-sm' : 'text-on-surface-variant hover:text-on-surface hover:bg-white/5'}`}>
            {icon}
            <div className="absolute left-full ml-4 px-2 py-1 bg-surface border border-outline-variant rounded text-on-surface font-code-sm text-code-sm opacity-0 group-hover:opacity-100 pointer-events-none z-50 whitespace-nowrap shadow-xl">
                {label}
            </div>
        </button>
    )
}
