import React from 'react';
import { Page } from '../types';
import { Rocket, EventAvailable, Groups, MilitaryTech, CodeBlocks, Quote, ArrowRight } from 'lucide-react';

interface ProposPageProps {
  onNavigate: (page: Page) => void;
}

export const ProposPage: React.FC<ProposPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-16">
      {/* Hero Header */}
      <section className="relative pt-6 pb-12 border-b border-[#472724] space-y-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
              Web Dev <span className="text-[#FFD700]">Challenge</span>
            </h1>
            <h2 className="text-xl md:text-2xl font-bold text-[#eebab5] leading-snug">
              La plateforme qui transforme les curieux en créateurs du web.
            </h2>
            <p className="text-base text-[#d0c6ab] leading-relaxed">
              Notre mission est de démocratiser l'apprentissage du développement web en supprimant la barrière entre la théorie et la réalité du métier. Nous croyons qu'apprendre à coder ne devrait pas être un parcours solitaire et fastidieux, mais une aventure quotidienne stimulante portée par une communauté passionnée.
            </p>
          </div>
          
          <div className="flex-1 w-full">
            <div className="relative rounded-2xl overflow-hidden border border-[#472724] shadow-2xl group">
              <img 
                src="https://alexsoyes.com/wp-content/uploads/2021/09/bureau-developpeur-jycouet-912x684.jpeg" 
                alt="Espace de travail moderne pour le développement web" 
                className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161308]/80 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Quote Section */}
      <section className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white">Pourquoi nous existons</h3>
            <p className="text-[#d0c6ab] leading-relaxed italic text-base">
              Trop de talents abandonnent parce que les ressources traditionnelles sont déconnectées du monde réel. Web Dev Challenge est né pour combler ce fossé.
            </p>
            <p className="text-[#d0c6ab] leading-relaxed text-base">
              Nous avons conçu un écosystème où chaque ligne de code écrite vous rapproche d'un projet concret. Que vous soyez étudiant en reconversion ou passionné autodidacte, notre approche par la pratique assure une mémorisation durable et un portfolio qui parle de lui-même.
            </p>
          </div>

          <div className="bg-[#FFD700]/5 border-l-4 border-[#FFD700] p-6 rounded-r-xl relative">
            <Quote className="w-8 h-8 text-[#FFD700] opacity-40 absolute top-4 left-3" />
            <blockquote className="pl-6 pt-2">
              <p className="text-lg font-medium leading-relaxed italic text-white">
                "La meilleure façon d'apprendre le web n'est pas de lire comment les autres l'ont construit, mais de poser soi-même les premières briques, jour après jour."
              </p>
              <footer className="mt-3 text-[#FFD700] font-bold text-sm">— L'équipe Web Dev Challenge / By FAS</footer>
            </blockquote>
          </div>
        </div>

        <div className="bg-[#1f1b10] border border-[#4d4732]/40 p-8 rounded-2xl space-y-8 shadow-xl">
          <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-3">
            <Rocket className="w-6 h-6 text-[#FFD700]" />
            <span>Fonctionnalités Clés</span>
          </h3>

          <ul className="space-y-6">
            <li className="flex gap-4">
              <div className="shrink-0 w-10 h-10 rounded bg-[#321c1a] border border-[#472724] flex items-center justify-center text-[#FFD700]">
                <EventAvailable className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-base">Défis Quotidiens</h4>
                <p className="text-xs md:text-sm text-[#d0c6ab] mt-0.5">Un nouveau challenge d'interface chaque matin pour muscler votre CSS et votre logique HTML.</p>
              </div>
            </li>

            <li className="flex gap-4">
              <div className="shrink-0 w-10 h-10 rounded bg-[#321c1a] border border-[#472724] flex items-center justify-center text-[#FFD700]">
                <Groups className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-base">Communauté Interactive</h4>
                <p className="text-xs md:text-sm text-[#d0c6ab] mt-0.5">Échangez des retours avec les autres apprenants et progressez ensemble.</p>
              </div>
            </li>

            <li className="flex gap-4">
              <div className="shrink-0 w-10 h-10 rounded bg-[#321c1a] border border-[#472724] flex items-center justify-center text-[#FFD700]">
                <MilitaryTech className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-base">Système de Récompenses</h4>
                <p className="text-xs md:text-sm text-[#d0c6ab] mt-0.5">Gagnez des Kikos et grimpez dans le classement pour rester motivé tout au long de votre parcours.</p>
              </div>
            </li>

            <li className="flex gap-4">
              <div className="shrink-0 w-10 h-10 rounded bg-[#321c1a] border border-[#472724] flex items-center justify-center text-[#FFD700]">
                <CodeBlocks className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-base">Correction Assistée</h4>
                <p className="text-xs md:text-sm text-[#d0c6ab] mt-0.5">Accédez à des solutions détaillées et des bonnes pratiques pour chaque défi terminé.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Services Grid */}
      <section className="space-y-8">
        <h2 className="text-3xl font-extrabold text-white text-center">Nos Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-[#2a1a18] border border-[#472724] border-t-4 border-blue-500 rounded-xl shadow-xl space-y-3">
            <h3 className="text-xl font-bold text-white">Formation Accélérée</h3>
            <p className="text-[#d0c6ab] text-sm leading-relaxed">
              Apprenez les bases et les concepts avancés du web en un temps record avec notre méthode intensive axée sur la pratique.
            </p>
          </div>

          <div className="p-6 bg-[#2a1a18] border border-[#472724] border-t-4 border-[#FFD700] rounded-xl shadow-xl space-y-3">
            <h3 className="text-xl font-bold text-white">Projets Réels</h3>
            <p className="text-[#d0c6ab] text-sm leading-relaxed">
              Travaillez sur des cas concrets issus du monde professionnel pour construire un portfolio solide et attractif.
            </p>
          </div>

          <div className="p-6 bg-[#2a1a18] border border-[#472724] border-t-4 border-purple-500 rounded-xl shadow-xl space-y-3">
            <h3 className="text-xl font-bold text-white">Accompagnement</h3>
            <p className="text-[#d0c6ab] text-sm leading-relaxed">
              Bénéficiez d'un suivi personnalisé et de retours constructifs de la part des leads pour ne jamais rester bloqué.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center">
        <div className="bg-[#FFD700] p-10 md:p-14 rounded-3xl text-[#221311] relative overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#221311]">
              Le web ne va pas se construire tout seul.
            </h2>
            <p className="text-lg font-medium opacity-90">
              Rejoignez l'aventure aujourd'hui et commencez à coder vos premières interfaces professionnelles.
            </p>
            <div className="pt-4">
              <button
                onClick={() => onNavigate('index')}
                className="inline-flex items-center justify-center px-8 py-4 bg-[#161308] text-white rounded-xl font-bold text-base hover:scale-105 transition-transform active:scale-95 shadow-2xl gap-2 cursor-pointer"
              >
                <span>Commencer l'aventure</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
