import { Bell } from 'lucide-react';

export function Topbar() {
  return (
    <header className="bg-surface/40 backdrop-blur-md fixed top-0 right-0 left-0 md:left-[240px] z-50 border-b border-white/5 shadow-sm flex justify-between items-center h-16 px-6 w-full transition-colors duration-500">
      <div className="flex items-center gap-4">
        <span className="md:hidden font-headline-lg-mobile text-headline-lg-mobile font-bold text-primary transition-colors duration-500">Project: Neon Synthwave 2026</span>
        <span className="hidden md:block font-headline-lg text-headline-lg font-bold text-primary tracking-tight transition-colors duration-500">Project: Neon Synthwave 2026</span>
      </div>
      <nav className="hidden lg:flex items-center gap-6">
        <a className="text-on-surface-variant hover:text-on-surface hover:text-surface-tint transition-colors duration-300 font-title-md text-title-md" href="#">Drafts</a>
        <a className="text-on-surface-variant hover:text-on-surface hover:text-surface-tint transition-colors duration-300 font-title-md text-title-md" href="#">Pipeline</a>
        <a className="text-on-surface-variant hover:text-on-surface hover:text-surface-tint transition-colors duration-300 font-title-md text-title-md" href="#">Archives</a>
      </nav>
      <div className="flex items-center gap-4">
        <button className="hidden sm:block px-4 py-1.5 border border-outline-variant text-on-surface rounded font-body-sm text-body-sm hover:border-primary-container hover:text-primary-container transition-colors duration-300">
          Vertex AI Ready
        </button>
        <button className="text-on-surface-variant hover:text-primary-container transition-colors">
          <Bell size={20} />
        </button>
        <div className="w-8 h-8 rounded-full bg-surface-variant border border-outline-variant overflow-hidden">
          <img 
            alt="User Avatar" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCco98ZCLzkGfkqKLGaTXmwvg_KuU216pPxqZX70E9cVVC-6V8Z0CfDyhYCc1Lajq8_t21I2fenuRO2K7wYCLozK7E5X-QI0GhGzyo6tAA1jw1VZxG_1LmmeVyTh02vKxd2d9aOQKjL5lK_bfyxOqsB4AKf8Biall-sF5krfU8qEUkrCiOP4gNbvgdChEfIOKgGzPMDFq6WNZjojGDaE1_BpKbKbyHEqIf2EMXh7NADynEFvGJw06xpK8WgHGCTj369TbiEI313_do"
          />
        </div>
      </div>
    </header>
  );
}
