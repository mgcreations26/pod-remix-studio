import { useState, useRef } from 'react';
import { Sparkles, Wand2, Layers, UploadCloud, X, Image as ImageIcon, Palette, CheckCircle2, ChevronUp, Clock, ArrowLeft } from 'lucide-react';

export function RemixStudio() {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [images, setImages] = useState<string[]>([
    "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=320&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=320&auto=format&fit=crop"
  ]);

  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const [promptType, setPromptType] = useState('tshirt');
  const [bgColor, setBgColor] = useState('white');
  const [instructions, setInstructions] = useState('');
  const [creativity, setCreativity] = useState(50);
  const [styleStrength, setStyleStrength] = useState(80);
  const [seed, setSeed] = useState('');

  const [isGenerating, setIsGenerating] = useState(false);

  type GenerationHistoryEntry = {
    id: string;
    images: string[];
    settings: {
      promptType: string;
      bgColor: string;
      instructions: string;
      creativity: number;
      styleStrength: number;
      seed: string;
    };
    timestamp: number;
  };

  const [history, setHistory] = useState<GenerationHistoryEntry[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [selectedHistoryIndex, setSelectedHistoryIndex] = useState(0);
  const [selectedGenerationIndex, setSelectedGenerationIndex] = useState(0);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    setIsUploading(true);
    setUploadProgress(0);
    
    const newImages: string[] = [];
    Array.from(files).forEach((file) => {
      if (file.type.startsWith('image/')) {
        newImages.push(URL.createObjectURL(file));
      }
    });

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20 + 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsUploading(false);
          setUploadProgress(0);
          if (newImages.length > 0) {
            setImages((prev) => [...prev, ...newImages]);
          }
        }, 500);
      }
      setUploadProgress(progress);
    }, 200);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setSelectedGenerationIndex(0);
    
    const bgFill = bgColor === 'black' ? '#111827' : bgColor === 'gray' ? '#9ca3af' : '#ffffff';
    const textFill = bgColor === 'white' ? '#1f2937' : '#ffffff';
    const seedVal = seed || Math.floor(Math.random() * 1000).toString();

    const finishGeneration = (newUrls: string[]) => {
      const entry: GenerationHistoryEntry = {
        id: Math.random().toString(36).substring(7),
        images: newUrls,
        settings: {
          promptType,
          bgColor,
          instructions,
          creativity,
          styleStrength,
          seed: seedVal
        },
        timestamp: Date.now()
      };
      setHistory(prev => [entry, ...prev]);
      setShowHistory(false);
      setSelectedHistoryIndex(0);
      setSelectedGenerationIndex(0);
      setIsGenerating(false);
    };

    const generateFallback = () => {
      const tShirtPath = "M250,200 C300,200 300,150 400,150 C500,150 500,200 550,200 L700,300 L620,400 L550,350 L550,700 L250,700 L250,350 L180,400 L100,300 Z";
      const tumblerPath = "M300,150 L500,150 L480,700 L320,700 Z";
      const shapePath = promptType === 'tumbler' ? tumblerPath : tShirtPath;
      
      const newUrls: string[] = [];
      for (let i = 0; i < 4; i++) {
        const varSeed = seed ? `${seed}-${i+1}` : Math.floor(Math.random() * 1000).toString();
        const strokeColor = i === 1 ? '#ef4444' : i === 2 ? '#3b82f6' : i === 3 ? '#10b981' : textFill;
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
          <rect width="800" height="800" fill="${bgFill}"/>
          <path d="${shapePath}" fill="rgba(128,128,128,0.2)" stroke="${strokeColor}" stroke-width="8" stroke-linejoin="round"/>
          <text x="400" y="380" font-family="system-ui, sans-serif" font-size="40" font-weight="bold" fill="${textFill}" text-anchor="middle">Remix: ${varSeed}</text>
          <text x="400" y="440" font-family="system-ui, sans-serif" font-size="24" fill="${textFill}" text-anchor="middle" opacity="0.8">Cre: ${creativity}% | Sty: ${styleStrength}%</text>
          ${instructions ? `<text x="400" y="480" font-family="system-ui, sans-serif" font-size="20" fill="${textFill}" text-anchor="middle" opacity="0.6">${instructions.substring(0, 40)}${instructions.length > 40 ? '...' : ''}</text>` : ''}
          <text x="400" y="520" font-family="system-ui, sans-serif" font-size="20" fill="${textFill}" text-anchor="middle" opacity="0.5">Variation ${i + 1}</text>
        </svg>`;
        newUrls.push(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
      }
      
      setTimeout(() => {
        finishGeneration(newUrls);
      }, 1500);
    };

    if (images.length === 0) {
      generateFallback();
      return;
    }

    const img = new window.Image();
    if (!images[0].startsWith('blob:')) {
      img.crossOrigin = 'anonymous';
    }
    
    img.onload = () => {
      const newUrls: string[] = [];
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 800;
      const ctx = canvas.getContext('2d');
      if (!ctx) return generateFallback();

      for (let i = 0; i < 4; i++) {
        ctx.clearRect(0, 0, 800, 800);
        ctx.fillStyle = bgFill;
        ctx.fillRect(0, 0, 800, 800);
        
        const scale = Math.min(600 / img.width, 600 / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        const x = (800 - w) / 2;
        const y = (800 - h) / 2 - 50;
        
        ctx.save();
        if (i === 1) {
           ctx.filter = "saturate(150%) hue-rotate(15deg)";
        } else if (i === 2) {
           ctx.filter = "contrast(120%) brightness(110%)";
        } else if (i === 3) {
           ctx.filter = "sepia(0.5) hue-rotate(-20deg)";
        }
        
        ctx.globalAlpha = 0.9;
        ctx.drawImage(img, x, y, w, h);
        ctx.restore();
        
        ctx.globalAlpha = 1.0;
        ctx.fillStyle = textFill;
        ctx.font = "bold 32px system-ui";
        ctx.textAlign = "center";
        const varSeed = seed ? `${seed}-${i+1}` : Math.floor(Math.random() * 1000).toString();
        ctx.fillText(`Remix: ${varSeed}`, 400, y + h + 60);
        
        ctx.font = "20px system-ui";
        ctx.globalAlpha = 0.8;
        ctx.fillText(`Cre: ${creativity}% | Sty: ${styleStrength}%`, 400, y + h + 100);
        
        if (instructions) {
           ctx.globalAlpha = 0.6;
           ctx.fillText(instructions.substring(0, 40) + (instructions.length > 40 ? '...' : ''), 400, y + h + 140);
        }
        ctx.globalAlpha = 0.5;
        ctx.fillText(`Variation ${i + 1}`, 400, y + h + 180);

        try {
          newUrls.push(canvas.toDataURL('image/jpeg', 0.9));
        } catch (e) {
          // fail silently on canvas taint
        }
      }

      if (newUrls.length === 0) {
        return generateFallback();
      }

      setTimeout(() => {
        finishGeneration(newUrls);
      }, 1500);
    };
    
    img.onerror = () => {
      generateFallback();
    };
    
    img.src = images[0];
  };

  return (
    <main className="flex-1 overflow-y-auto pt-24 pb-12 px-4 md:px-6 lg:px-8 max-w-[1600px] mx-auto w-full h-full flex flex-col">
      <div className="mb-6 shrink-0">
        <h2 className="font-display-lg text-display-lg text-on-surface mb-2 font-bold tracking-tight">Remix Studio</h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant">Experiment with new styles, mashups, and aesthetic transformations.</p>
      </div>
      
      <div className="flex-1 grid grid-cols-1 xl:grid-cols-12 gap-6 min-h-0">
        
        {/* Left Panel: Configurator */}
        <div className="xl:col-span-5 glass-panel rounded-xl flex flex-col overflow-hidden shadow-lg border-outline-variant/40 bg-surface-container-lowest/80 relative">
          <div className="absolute top-0 right-0 w-48 h-48 bg-primary-container/10 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

          <div className="p-5 border-b border-outline-variant/30 flex items-center justify-between shrink-0 bg-surface/50 backdrop-blur-md z-10">
             <h3 className="font-headline-lg-mobile text-xl text-on-surface font-semibold flex items-center gap-2">
               <Wand2 className="text-surface-tint" size={22} />
               Remix Settings
             </h3>
             <span className="px-3 py-1 bg-surface-variant border border-outline-variant rounded font-label-caps text-label-caps text-on-surface-variant tracking-wider">v2026.1</span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-8 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-surface-variant [&::-webkit-scrollbar-thumb]:rounded-full">
            
            {/* Source Assets */}
            <div>
               <div className="flex items-center justify-between mb-4">
                 <h4 className="font-title-md text-base text-on-surface flex items-center gap-2">
                   <Layers className="text-surface-tint" size={18} /> Source Assets
                 </h4>
                 <span className="font-code-sm text-xs px-2 py-0.5 bg-surface-variant rounded text-on-surface-variant">INPUT</span>
               </div>
               
               <div className="space-y-4">
                  {/* Reference Images Collection */}
                  {images.length > 0 && (
                      <div className="grid grid-cols-3 gap-3">
                          {images.map((src, idx) => (
                            <div key={idx} className="aspect-square rounded-lg border border-outline-variant/30 overflow-hidden relative group/item">
                                <img src={src} className="w-full h-full object-cover" alt={`Reference ${idx + 1}`} />
                                <div className="absolute inset-0 bg-background/50 opacity-0 group-hover/item:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                    <button onClick={() => setImages(prev => prev.filter((_, i) => i !== idx))} className="p-1.5 bg-error/20 text-error rounded hover:bg-error hover:text-on-error transition-colors"><X size={16}/></button>
                                </div>
                            </div>
                          ))}
                      </div>
                  )}

                  {/* Drag & Drop Add More */}
                  <div 
                    className={`border-2 border-dashed rounded-lg transition-all flex flex-col items-center justify-center p-5 group/upload relative ${
                      isDragging ? 'border-primary-container bg-primary-container/10 ring-2 ring-primary-container/50' : 'border-outline-variant/40 bg-surface-container-low/30 hover:border-primary-container/50 hover:bg-primary-container/5 cursor-pointer'
                    }`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => !isUploading && fileInputRef.current?.click()}
                  >
                    {isUploading && (
                      <div className="absolute inset-0 bg-surface-container-low/90 flex flex-col items-center justify-center rounded-lg backdrop-blur-sm z-10">
                        <p className="font-title-md text-sm text-primary-container mb-3">{Math.round(uploadProgress)}% Uploaded</p>
                        <div className="w-2/3 h-1.5 bg-surface-variant rounded-full overflow-hidden">
                          <div className="h-full bg-primary-container transition-all duration-200" style={{ width: `${uploadProgress}%` }}></div>
                        </div>
                      </div>
                    )}
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      multiple 
                      accept="image/*,.ase" 
                      onChange={(e) => handleFiles(e.target.files)}
                    />
                    <UploadCloud size={20} className={`mb-2 transition-colors ${isDragging ? 'text-primary-container scale-110' : 'text-on-surface-variant group-hover/upload:text-primary-container'}`} />
                    <p className={`font-title-md text-sm mb-1 transition-colors ${isDragging ? 'text-primary-container' : 'text-on-surface group-hover/upload:text-primary-container'}`}>
                      {isDragging ? 'Drop files here to upload' : 'Upload more assets'}
                    </p>
                  </div>
               </div>
            </div>

            {/* Prompt Type */}
            <div>
               <h4 className="font-title-md text-base text-on-surface mb-3 flex items-center gap-2">Prompt Type</h4>
               <div className="space-y-3">
                  {[
                    { id: 'custom', label: 'Custom Prompt Only', desc: 'Use your own custom instructions without any pre-prompt' },
                    { id: 'tshirt', label: 'T-Shirt PNG Design Variation Pre-Prompt', desc: 'Optimized prompt for T-shirt PNG designs with background color options', icon: <Sparkles size={14} className="text-primary-container mr-1 inline"/> },
                    { id: 'tumbler', label: 'Tumbler Wrap PNG Design Variation Pre-Prompt', desc: 'Specialized prompt for complete tumbler design variations (no background changes)', icon: <Sparkles size={14} className="text-primary-container mr-1 inline"/> }
                  ].map(pt => (
                    <div 
                      key={pt.id}
                      onClick={() => setPromptType(pt.id)}
                      className={`border rounded-xl p-4 flex items-start gap-4 cursor-pointer transition-all ${promptType === pt.id ? 'border-primary-container bg-primary-container/10 ring-1 ring-primary-container/50 shadow-lg shadow-primary-container/5' : 'border-outline-variant/40 bg-surface-container-low/30 hover:border-primary-container/40'}`}
                    >
                       <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${promptType === pt.id ? 'border-primary-container' : 'border-outline-variant'}`}>
                          {promptType === pt.id && <div className="w-2.5 h-2.5 rounded-full bg-primary-container"></div>}
                       </div>
                       <div>
                          <div className={`font-title-md text-sm mb-1 transition-colors ${promptType === pt.id ? 'text-primary-container' : 'text-on-surface'}`}>
                             {pt.icon}{pt.label}
                          </div>
                          <div className="font-body-sm text-sm text-on-surface-variant/80">{pt.desc}</div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Background Color */}
            <div className={promptType === 'tumbler' ? 'opacity-50 pointer-events-none' : ''}>
               <h4 className="font-title-md text-base text-on-surface mb-3 flex items-center gap-2">Background Color</h4>
               <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'white', label: 'White', hex: '#FFFFFF', border: '#E5E7EB' },
                    { id: 'gray', label: 'Gray', hex: '#9CA3AF', border: '#6B7280' },
                    { id: 'black', label: 'Black', hex: '#000000', border: '#374151' }
                  ].map(bg => (
                    <div
                      key={bg.id}
                      onClick={() => setBgColor(bg.id)}
                      className={`border rounded-xl p-3 flex flex-col items-center gap-3 cursor-pointer transition-all relative ${bgColor === bg.id ? 'border-primary-container bg-primary-container/10 ring-1 ring-primary-container/50' : 'border-outline-variant/40 bg-surface-container-low/30 hover:border-primary-container/40'}`}
                    >
                        {bgColor === bg.id && (
                           <div className="absolute -top-2 -right-2 bg-surface rounded-full">
                             <CheckCircle2 size={20} className="text-primary-container fill-primary-container/20" />
                           </div>
                        )}
                        <div className="w-10 h-10 rounded-lg shadow-inner border" style={{ backgroundColor: bg.hex, borderColor: bg.border }}></div>
                        <span className={`font-body-sm text-sm font-medium ${bgColor === bg.id ? 'text-primary-container' : 'text-on-surface-variant'}`}>{bg.label}</span>
                    </div>
                  ))}
               </div>
               <p className="font-body-sm text-xs text-primary-container mt-3 flex items-start gap-1.5 opacity-80">
                  <Sparkles size={14} className="shrink-0 mt-0.5" /> 
                  Background color will be applied to your generated design.
               </p>
            </div>

            {/* Additional Instructions */}
            <div>
               <div className="flex items-center justify-between mb-3">
                   <h4 className="font-title-md text-base text-on-surface">Additional Instructions <span className="text-on-surface-variant font-normal text-sm">(Optional)</span></h4>
                   <span className="font-code-sm text-xs text-on-surface-variant">{instructions.length} characters</span>
               </div>
               <textarea 
                  className="w-full bg-surface-container-low/50 border border-outline-variant/40 rounded-xl text-on-surface font-body-lg py-3 px-4 focus:ring-1 focus:ring-primary-container focus:border-primary-container transition-colors outline-none resize-none h-32 placeholder:text-on-surface-variant/50" 
                  placeholder="Add any specific details or modifications you want (optional - the T-shirt PNG pre-prompt is already active)"
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
               ></textarea>
               <p className="font-body-sm text-xs text-on-surface-variant mt-2 opacity-80">
                  Any text you add here will be appended as additional guidance for the AI.
               </p>
            </div>

            {/* Advanced Settings */}
            <div>
               <h4 className="font-title-md text-base text-on-surface mb-4">Advanced Settings</h4>
               
               <div className="space-y-6">
                 {/* Creativity Level Slider */}
                 <div>
                   <div className="flex justify-between mb-2">
                     <label className="font-body-sm text-sm text-on-surface-variant">Creativity Level</label>
                     <span className="font-code-sm text-sm text-primary-container">{creativity}%</span>
                   </div>
                   <input 
                     type="range" 
                     min="0" max="100" 
                     value={creativity} 
                     onChange={(e) => setCreativity(parseInt(e.target.value))}
                     className="w-full accent-primary-container"
                   />
                   <div className="flex justify-between mt-1 text-[10px] text-on-surface-variant/70 uppercase">
                     <span>Strict</span>
                     <span>Creative</span>
                   </div>
                 </div>

                 {/* Style Strength Slider */}
                 <div>
                   <div className="flex justify-between mb-2">
                     <label className="font-body-sm text-sm text-on-surface-variant">Style Strength</label>
                     <span className="font-code-sm text-sm text-primary-container">{styleStrength}%</span>
                   </div>
                   <input 
                     type="range" 
                     min="0" max="100" 
                     value={styleStrength} 
                     onChange={(e) => setStyleStrength(parseInt(e.target.value))}
                     className="w-full accent-primary-container"
                   />
                   <div className="flex justify-between mt-1 text-[10px] text-on-surface-variant/70 uppercase">
                     <span>Subtle</span>
                     <span>Intense</span>
                   </div>
                 </div>

                 {/* Seed */}
                 <div>
                   <label className="font-body-sm text-sm text-on-surface-variant block mb-2">Generation Seed <span className="opacity-70">(Optional)</span></label>
                   <div className="flex gap-2">
                     <input 
                       type="number" 
                       placeholder="Random" 
                       value={seed}
                       onChange={(e) => setSeed(e.target.value)}
                       className="flex-1 bg-surface-container-low/50 border border-outline-variant/40 rounded-xl text-on-surface font-code-sm py-2 px-3 focus:ring-1 focus:ring-primary-container focus:border-primary-container outline-none placeholder:text-on-surface-variant/50"
                     />
                     <button 
                       className="px-3 py-2 bg-surface-variant hover:bg-surface-container-high border border-outline-variant rounded-xl transition-colors text-on-surface-variant flex items-center justify-center shrink-0"
                       onClick={() => setSeed(Math.floor(Math.random() * 999999999).toString())}
                       title="Randomize Seed"
                     >
                       <Wand2 size={18} />
                     </button>
                   </div>
                 </div>
               </div>
            </div>

          </div>

          <div className="p-5 border-t border-outline-variant/30 bg-surface/50 backdrop-blur-md shrink-0 z-10">
             <button 
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full py-4 bg-primary-container text-on-primary-container rounded-xl font-title-md text-lg font-bold neon-glow hover:bg-primary-fixed transition-all flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
             >
                {isGenerating ? (
                  <>
                     <div className="w-5 h-5 border-2 border-on-primary-container/30 border-t-on-primary-container rounded-full animate-spin"></div>
                     Generating...
                  </>
                ) : (
                  <>
                     <Sparkles className="group-hover:rotate-12 transition-transform" size={22} />
                     Generate Remix
                  </>
                )}
             </button>
          </div>
        </div>

        {/* Right Panel: Generations Base */}
        <div className="xl:col-span-7 glass-panel rounded-xl flex flex-col relative overflow-hidden bg-surface-container-lowest border-outline-variant/40">
           
           {history.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-surface-container-low/20">
                 <div className="w-20 h-20 rounded-2xl bg-surface-variant border border-outline-variant/30 flex items-center justify-center mb-6 shadow-xl text-primary-container/60">
                    <ChevronUp size={40} />
                 </div>
                 <h3 className="font-display-lg text-2xl font-bold text-on-surface mb-2">No Generations Yet</h3>
                 <p className="font-body-lg text-on-surface-variant max-w-md">
                    Configure your remix settings on the left pane and click <strong className="text-primary-container">Generate Remix</strong> to see your variations appear here.
                 </p>
              </div>
           ) : showHistory ? (
              <div className="flex-1 overflow-y-auto p-6 flex flex-col">
                 <div className="flex items-center justify-between mb-6 shrink-0">
                    <div className="flex items-center gap-3">
                       <button onClick={() => setShowHistory(false)} className="p-2 hover:bg-surface-variant rounded-full transition-colors text-on-surface-variant hover:text-on-surface">
                          <ArrowLeft size={20} />
                       </button>
                       <h3 className="font-headline-lg-mobile text-xl text-on-surface font-semibold flex items-center gap-2">
                         <Clock size={20} className="text-primary-container" /> Generation History
                       </h3>
                    </div>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 content-start">
                    {history.map((entry, idx) => (
                       <div key={entry.id} className="border border-outline-variant/40 rounded-xl overflow-hidden bg-surface-container-low/50 hover:border-primary-container/50 hover:bg-primary-container/5 transition-all cursor-pointer group" onClick={() => { setSelectedHistoryIndex(idx); setSelectedGenerationIndex(0); setShowHistory(false); }}>
                          <div className="p-4 flex gap-4">
                             <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-surface-variant border border-outline-variant/30 relative">
                                <img src={entry.images[0]} className="w-full h-full object-cover relative z-10" />
                                <div className="absolute inset-0 bg-surface-variant opacity-10" style={{
                                    backgroundImage: 'conic-gradient(#fff 90deg, transparent 90deg 180deg, #fff 180deg 270deg, transparent 270deg)',
                                    backgroundSize: '10px 10px'
                                }}></div>
                             </div>
                             <div className="flex-1 min-w-0 flex flex-col justify-center">
                                <h4 className="font-title-md text-on-surface truncate">Remix: {entry.settings.seed}</h4>
                                <div className="text-xs text-on-surface-variant mt-1 space-y-1">
                                   <div className="flex justify-between"><span>Type:</span> <span className="font-medium text-on-surface capitalize">{entry.settings.promptType}</span></div>
                                   <div className="flex justify-between"><span>Bg:</span> <span className="font-medium text-on-surface capitalize">{entry.settings.bgColor}</span></div>
                                   <div className="flex items-center gap-2 mt-1">
                                      <span className="px-1.5 py-0.5 bg-surface-variant rounded font-code-sm text-[10px]">C: {entry.settings.creativity}%</span>
                                      <span className="px-1.5 py-0.5 bg-surface-variant rounded font-code-sm text-[10px]">S: {entry.settings.styleStrength}%</span>
                                   </div>
                                </div>
                             </div>
                          </div>
                          <div className="bg-surface-variant/50 px-4 py-2 border-t border-outline-variant/20 flex justify-between items-center">
                             <span className="font-body-sm text-[11px] text-on-surface-variant/70">{new Date(entry.timestamp).toLocaleTimeString()}</span>
                             <span className="font-title-md text-xs text-primary-container group-hover:underline">View</span>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
           ) : (
              <div className="flex-1 overflow-y-auto p-6 flex flex-col">
                 <div className="flex items-center justify-between mb-6 shrink-0">
                    <h3 className="font-headline-lg-mobile text-xl text-on-surface font-semibold">
                       {selectedHistoryIndex === 0 ? "Latest Generation" : `Generation: ${history[selectedHistoryIndex]?.settings.seed}`}
                       {history.length > 1 && selectedHistoryIndex !== 0 && <span className="ml-3 text-sm font-normal text-on-surface-variant px-2 py-0.5 border border-outline-variant rounded-full">Archived</span>}
                    </h3>
                    <div className="flex gap-2">
                       <button onClick={() => setShowHistory(true)} className="px-3 py-1.5 text-sm font-title-md border border-outline-variant text-on-surface hover:bg-surface-variant transition-colors rounded flex items-center gap-1.5"><Clock size={16}/>History</button>
                       <button className="px-3 py-1.5 text-sm font-title-md bg-primary-container/20 text-primary-container hover:bg-primary-container/30 transition-colors rounded">Download All</button>
                    </div>
                 </div>
                 
                 <div className="flex-1 rounded-xl overflow-hidden border border-outline-variant/30 shadow-2xl relative bg-surface flex items-center justify-center p-4">
                    {/* Checkered background for PNG preview */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                        backgroundImage: 'conic-gradient(#fff 90deg, transparent 90deg 180deg, #fff 180deg 270deg, transparent 270deg)',
                        backgroundSize: '20px 20px',
                        backgroundPosition: '0 0, 10px 10px'
                    }}></div>
                    
                    <img 
                       src={history[selectedHistoryIndex]?.images[selectedGenerationIndex || 0]} 
                       alt="Generated variation" 
                       className="max-w-full max-h-full object-contain relative z-10" 
                    />
                 </div>
                 
                 <div className="grid grid-cols-4 gap-4 mt-4 shrink-0">
                    {history[selectedHistoryIndex]?.images.map((gen, idx) => (
                       <div 
                         key={idx} 
                         onClick={() => setSelectedGenerationIndex(idx)}
                         className={`aspect-square rounded-lg border-2 bg-surface flex items-center justify-center overflow-hidden relative cursor-pointer group transition-colors ${selectedGenerationIndex === idx ? 'border-primary-container' : 'border-transparent hover:border-outline-variant'}`}
                       >
                           <img src={gen} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                           <div className="absolute top-1 right-1 bg-surface-variant text-on-surface text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider shadow-sm">V{idx + 1}</div>
                       </div>
                    ))}
                 </div>
              </div>
           )}
        </div>

      </div>
    </main>
  );
}

