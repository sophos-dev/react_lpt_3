import React from 'react';
import { Page } from '../types';
import { Terminal, Code, Cpu } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#110e05] border-t border-[#4d4732]/20 w-full mt-auto text-[#eae2cf]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand & Social Column */}
          <div className="col-span-1 md:col-span-1 space-y-4">
            <div className="text-xl font-bold text-white tracking-tight">Les Pros de la Tech</div>
            <p className="text-[#d0c6ab] text-xs leading-relaxed opacity-80">
              © {new Date().getFullYear()} Les Pros de la Tech.<br />
              La Tech comme passion.
            </p>
            
            {/* Tech Icons */}
            <div className="flex items-center gap-3 pt-2 text-[#e9c400]">
              <Terminal className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
              <Code className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
              <Cpu className="w-5 h-5 cursor-pointer hover:text-white transition-colors" />
            </div>

            {/* Social SVGs */}
            <div className="flex items-center gap-4 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-black hover:opacity-80 transition-opacity" aria-label="Facebook">
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" fill="#ffffff"/>
                  <path d="M13.845 18v-5.46h1.833l.275-2.13h-2.108V9.052c0-.616.171-1.037 1.055-1.037h1.127V6.107a15.11 15.11 0 0 0-1.642-.084c-1.624 0-2.736.992-2.736 2.812v1.567H9.806v2.13h1.792V18h2.247Z" fill="#161308"/>
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#FFD700] transition-colors" aria-label="YouTube">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#FFD700] transition-colors" aria-label="TikTok">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.63 4.16 1.12 1.25 2.7 1.95 4.36 2.06v3.82c-1.5-.15-2.96-.78-4.1-1.78-.32-.28-.61-.59-.87-.93v5.99c.04 2.19-.87 4.31-2.47 5.79-1.87 1.76-4.52 2.45-7.01 1.83-2.43-.59-4.5-2.44-5.33-4.79-.98-2.65-.33-5.75 1.65-7.79 1.68-1.76 4.14-2.52 6.52-1.99v3.85c-1.28-.41-2.7-.1-3.71.74-.95.77-1.38 2.05-1.12 3.25.26 1.25 1.24 2.24 2.48 2.5 1.22.28 2.55-.17 3.27-1.17.43-.57.65-1.28.62-1.99V.02z"/>
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#FFD700] transition-colors" aria-label="LinkedIn">
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Links Columns */}
          <div>
            <h4 className="text-white font-bold mb-3 uppercase text-xs tracking-widest">Plateforme</h4>
            <ul className="space-y-2 text-xs text-[#d0c6ab]">
              <li><button onClick={() => onNavigate('accueil')} className="hover:text-[#FFD700] transition-colors">Défis & Modules</button></li>
              <li><button onClick={() => onNavigate('jeux')} className="hover:text-[#FFD700] transition-colors">Gaming Tech Zone</button></li>
              <li><button onClick={() => onNavigate('jeux-quiz')} className="hover:text-[#FFD700] transition-colors">Quiz de l'Élite</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase text-xs tracking-widest">Navigation</h4>
            <ul className="space-y-2 text-xs text-[#d0c6ab]">
              <li><button onClick={() => onNavigate('accueil')} className="hover:text-[#FFD700] transition-colors">Accueil</button></li>
              <li><button onClick={() => onNavigate('propos')} className="hover:text-[#FFD700] transition-colors">À Propos</button></li>
              <li><button onClick={() => onNavigate('projet')} className="hover:text-[#FFD700] transition-colors">Nos Projets</button></li>
              <li><button onClick={() => onNavigate('mission')} className="hover:text-[#FFD700] transition-colors">Notre Mission</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-3 uppercase text-xs tracking-widest">Support & Contact</h4>
            <ul className="space-y-2 text-xs text-[#d0c6ab]">
              <li><button onClick={() => onNavigate('contact')} className="hover:text-[#FFD700] transition-colors">Contactez-nous</button></li>
              <li><a href="https://www.lesprosdelatech.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFD700] transition-colors">www.lesprosdelatech.com</a></li>
              <li><a href="https://challenges.lesprosdelatech.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFD700] transition-colors">challenges.lesprosdelatech.com</a></li>
              <li><button onClick={() => onNavigate('propos')} className="hover:underline text-[#FFD700] font-semibold">By FAS</button></li>
            </ul>
          </div>
        </div>

        {/* Bottom Hashtags & Rights */}
        <div className="pt-6 border-t border-[#393528]/50 flex flex-col sm:flex-row justify-between items-center text-xs text-[#d0c6ab]">
          <p>© 2026 Les Pros de la Tech - All rights reserved.</p>
          <div className="flex gap-4 font-bold text-white text-sm mt-3 sm:mt-0">
            <span>#LPT</span>
            <span>#ChallengeLPT</span>
            <span>#LesProsDeLaTech</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
