import React from 'react';
import { Page } from '../types';
import { ExternalLink, ArrowRight } from 'lucide-react';

interface IndexPageProps {
  onNavigate: (page: Page) => void;
}

export const IndexPage: React.FC<IndexPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-140px)] px-6 py-12 text-center relative z-10 overflow-hidden">
      {/* Title Block */}
      <div className="mb-8" data-purpose="main-title-block">
        <h1 className="challenge-title font-extrabold flex items-center justify-center gap-2 md:gap-4 select-none">
          <span className="bracket-yellow">{'{'}</span>
          <span className="text-white">Challenge</span>
          <span className="bracket-yellow">{'}'}</span>
        </h1>
        <h2 className="text-3xl md:text-5xl font-light -mt-2 md:-mt-4 mb-3 text-[#fff6df]">
          Développement Web
        </h2>
        <p className="text-sm md:text-base italic opacity-80 text-[#FFD700] font-medium">
          Let's go!!!
        </p>
      </div>

      {/* CTA and Body Content */}
      <div className="space-y-8 max-w-2xl mx-auto" data-purpose="content-body">
        <div data-purpose="call-to-action">
          <p className="text-2xl md:text-4xl font-medium text-white tracking-tight">
            Ma première page HTML
          </p>
        </div>

        <p className="text-base md:text-lg opacity-90 text-[#d0c6ab] leading-relaxed">
          Pour ce <strong>challenge</strong> de développement web, j'ai créé un site fictif pour <i>les Pros de la Tech</i>. Cela affûte mes compétences de futur développeur.
        </p>

        <blockquote className="border-l-4 border-[#FFD700] pl-6 py-3 text-left italic text-lg md:text-xl text-gray-200 bg-[#0a0a0a]/80 backdrop-blur-md rounded-r-lg shadow-xl" data-purpose="quote">
          "Je vous invite donc à le visiter et à l'apprécier. Bonne exploration !"
        </blockquote>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <button
            onClick={() => onNavigate('accueil')}
            className="border border-black bg-white text-black px-8 py-3.5 rounded-full font-bold hover:bg-[#FFD700] hover:scale-105 transition-all uppercase tracking-wider text-sm flex items-center justify-center gap-2 shadow-lg active:scale-95 cursor-pointer"
          >
            <span>Découvrir mon site</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <a
            href="https://developer.mozilla.org"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#FFD700]/50 text-white px-8 py-3.5 rounded-full font-bold hover:bg-[#0a0a0a] hover:text-[#FFD700] hover:border-[#FFD700] transition-all uppercase tracking-wider text-sm flex items-center justify-center gap-2 active:scale-95"
          >
            <span>Visiter MDN Docs</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Section Divider */}
      <div className="w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-[#FFD700]/40 to-transparent my-12" data-purpose="section-divider"></div>

      {/* Decorative Geometric Background Shapes */}
      <div className="fixed bottom-0 left-0 w-full flex justify-between items-end pointer-events-none px-4 md:px-0 translate-y-1/4 opacity-40 z-0" data-purpose="decorative-shapes">
        <div className="w-1/6 aspect-square bg-green-500 blur-md" style={{ clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)' }}></div>
        <div className="w-1/6 aspect-square bg-blue-600 blur-md" style={{ clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)' }}></div>
        <div className="w-1/6 aspect-square bg-purple-600 blur-md" style={{ clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)' }}></div>
        <div className="w-1/6 aspect-square bg-yellow-400 blur-md" style={{ clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)' }}></div>
        <div className="w-1/6 aspect-square bg-red-600 blur-md" style={{ clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)' }}></div>
      </div>
    </div>
  );
};
