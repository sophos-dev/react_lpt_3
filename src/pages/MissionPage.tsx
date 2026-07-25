import React from 'react';
import { Page } from '../types';
import { CheckCircle2, Target, Lightbulb, Users, ArrowRight, ExternalLink } from 'lucide-react';

interface MissionPageProps {
  onNavigate: (page: Page) => void;
}

export const MissionPage: React.FC<MissionPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-16">
      {/* Hero Header */}
      <section className="text-center space-y-6 pt-6 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
          NOTRE <span className="text-[#FFD700]">MISSION</span>
        </h1>
        <p className="text-lg md:text-xl text-[#d0c6ab] leading-relaxed">
          Démocratiser l'apprentissage du web par la pratique quotidienne. Pas de théorie interminable, juste du code, des projets concrets et du plaisir.
        </p>
      </section>

      {/* Structure & Roadmap */}
      <section className="bg-[#1f1b10] border border-[#4d4732]/30 rounded-2xl p-8 md:p-12 space-y-8 shadow-xl">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white uppercase tracking-wider text-center">
          Structure du <span className="text-[#FFD700]">Projet</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 pt-4">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-[#FFD700]" />
              <span>Fonctionnalités prévues</span>
            </h3>
            <ul className="space-y-3 text-[#d0c6ab] text-sm md:text-base">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD700] shrink-0" />
                <span>Apprentissage quotidien du HTML/CSS & React</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD700] shrink-0" />
                <span>Projets pratiques basés sur des designs réels</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD700] shrink-0" />
                <span>Système de récompense en "Kikos"</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD700] shrink-0" />
                <span>
                  Accès aux <a href="https://developer.mozilla.org/" target="_blank" rel="noopener noreferrer" className="text-[#FFD700] underline font-semibold">MDN Web Docs</a> pour la documentation
                </span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD700] shrink-0" />
                <span>Communauté d'entraide via Discord & Salons d'aide technique</span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-[#FFD700]" />
              <span>Étapes de réalisation</span>
            </h3>
            <ol className="space-y-3 text-[#d0c6ab] text-sm md:text-base list-decimal list-inside">
              <li>Analyse des maquettes originales et besoins frontend</li>
              <li>Configuration de la structure HTML sémantique & JSX</li>
              <li>Mise en place du Design System (Tailwind CSS, typographie, couleurs)</li>
              <li>Développement des composants React interactifs</li>
              <li>Déploiement et tests finaux sur Cloud Run</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Detailed Goals */}
      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <div className="inline-block px-3 py-1 rounded bg-[#FFD700]/10 border border-[#FFD700]/30 text-[#FFD700] text-xs font-bold tracking-widest uppercase">
            Le Concept
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
            Maîtriser le Web Dev en 30 jours.
          </h2>
          <p className="text-base text-[#d0c6ab] leading-relaxed">
            Le "Web Dev Challenge" est né d'un constat simple : la plupart des tutoriels s'arrêtent avant la mise en pratique réelle. Nous avons créé un parcours où chaque jour apporte un nouveau défi visuel et logique.
          </p>

          <div className="space-y-4 pt-2">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#FFD700] mt-1 shrink-0" />
              <div>
                <span className="font-bold text-white block">Apprentissage Itératif</span>
                <span className="text-sm text-[#d0c6ab]">Chaque défi s'appuie sur les connaissances de la veille.</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#FFD700] mt-1 shrink-0" />
              <div>
                <span className="font-bold text-white block">Focus UI/UX & React</span>
                <span className="text-sm text-[#d0c6ab]">Apprenez à coder des interfaces modernes et fluides.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-8 border border-[#4d4732]/40 shadow-xl flex items-center justify-center min-h-[260px]">
          <div className="grid grid-cols-3 gap-4 w-full">
            <div className="h-20 bg-[#472724] rounded-lg animate-pulse"></div>
            <div className="h-20 bg-[#FFD700]/80 rounded-lg animate-pulse"></div>
            <div className="h-20 bg-[#472724] rounded-lg animate-pulse"></div>
            <div className="h-28 col-span-2 bg-[#472724] rounded-lg animate-pulse"></div>
            <div className="h-28 bg-[#FFD700]/40 rounded-lg animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Authors / Team Section */}
      <section className="bg-[#1f1b10] border border-[#4d4732]/30 p-8 md:p-12 rounded-2xl space-y-8 shadow-xl text-center">
        <div className="space-y-3">
          <h2 className="text-3xl font-extrabold text-white flex items-center justify-center gap-2">
            <Users className="w-7 h-7 text-[#FFD700]" />
            <span>L'équipe derrière le challenge</span>
          </h2>
          <div className="w-20 h-1 bg-[#FFD700] mx-auto rounded-full"></div>
        </div>

        <div className="max-w-3xl mx-auto space-y-4 text-left">
          <h3 className="text-2xl font-bold text-[#FFD700]">Les Pros de la Tech</h3>
          <p className="text-base text-[#d0c6ab] leading-relaxed">
            Nous sommes un collectif de développeurs seniors et de designers passionnés par la transmission. Notre but est de briser les barrières à l'entrée du métier de développeur en proposant des ressources gratuites, modernes et surtout concrètes.
          </p>

          <div className="flex gap-4 pt-4">
            <a href="https://www.lesprosdelatech.com/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#FFD700] transition-colors flex items-center gap-1 text-sm font-semibold">
              <span>lesprosdelatech.com</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="text-center">
        <div className="bg-[#FFD700] p-10 rounded-3xl text-[#221311] space-y-4">
          <h2 className="text-3xl font-extrabold">Prêt à relever votre premier défi ?</h2>
          <p className="text-base font-medium opacity-90">Rejoignez plus de 5,000 développeurs qui apprennent ensemble chaque jour.</p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('index')}
              className="px-8 py-3.5 bg-[#161308] text-white rounded-xl font-bold hover:scale-105 transition-transform flex items-center gap-2 mx-auto"
            >
              <span>Commencer l'aventure</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
