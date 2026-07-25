import React, { useState } from 'react';
import { Page } from '../types';
import { Code, BookOpen, Trophy, Sparkles, ChevronDown, Gamepad2, ArrowRight } from 'lucide-react';

interface AccueilPageProps {
  onNavigate: (page: Page) => void;
}

export const AccueilPage: React.FC<AccueilPageProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      question: "Qu'est-ce que le Web Dev Challenge ?",
      answer: "C'est une plateforme d'apprentissage pragmatique conçue pour apprendre le développement web (HTML, CSS, JavaScript, React) par la pratique quotidienne avec des défis interactifs."
    },
    {
      question: "Comment fonctionnent les points KIKOS ?",
      answer: "Vous gagnez des KIKOS en résolvant des quiz, en complétant des TPs et en participant activement aux défis. Les KIKOS débloquent des ressources et des certifications."
    },
    {
      question: "Faut-il de l'expérience préalable pour commencer ?",
      answer: "Non ! Le parcours est structuré pour vous accompagner des fondamentaux jusqu'aux architectures full-stack modernes."
    },
    {
      question: "Comment rejoindre la communauté ?",
      answer: "Rejoignez notre serveur Discord et contribuez aux projets open-source des Pros de la Tech pour échanger avec des développeurs seniors."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-16">
      {/* Hero Header */}
      <section className="text-center space-y-6 pt-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/30 text-[#FFD700] text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>Plateforme Officielle - Les Pros de la Tech</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
          Bienvenue sur le <span className="text-[#FFD700]">Challenge Web</span>
        </h1>

        <p className="text-base md:text-xl text-[#d0c6ab] max-w-3xl mx-auto leading-relaxed">
          Développez vos compétences en codant des projets réels. Pas de théorie stérile, juste de la pratique, des défis stimulants et une communauté passionnée.
        </p>

        <div className="flex flex-wrap gap-4 justify-center pt-2">
          <button
            onClick={() => onNavigate('jeux')}
            className="bg-[#FFD700] text-[#221b00] px-8 py-3.5 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(255,215,0,0.4)] hover:scale-105 transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
          >
            <Gamepad2 className="w-5 h-5" />
            <span>Tester vos connaissances (Jeux)</span>
          </button>
          
          <button
            onClick={() => onNavigate('projet')}
            className="border border-[#4d4732] text-[#eae2cf] hover:text-[#FFD700] hover:border-[#FFD700] px-8 py-3.5 rounded-xl font-bold transition-all flex items-center gap-2 active:scale-95 cursor-pointer bg-[#1f1b10]"
          >
            <BookOpen className="w-5 h-5" />
            <span>Voir les projets</span>
          </button>
        </div>
      </section>

      {/* Feature Modules Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300 border border-[#4d4732]/30 flex flex-col justify-between group">
          <div>
            <div className="w-14 h-14 rounded-xl bg-[#FFD700]/10 border border-[#FFD700]/30 flex items-center justify-center text-[#FFD700] mb-6 group-hover:scale-110 transition-transform">
              <Code className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Fondamentaux Web</h3>
            <p className="text-sm text-[#d0c6ab] leading-relaxed mb-6">
              Maîtrisez la sémantique HTML5, Flexbox, CSS Grid et Tailwind CSS à travers des maquettes concrètes.
            </p>
          </div>
          <button
            onClick={() => onNavigate('mission')}
            className="text-sm font-bold text-[#FFD700] flex items-center gap-1 hover:gap-2 transition-all"
          >
            <span>Découvrir le programme</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="glass-card rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300 border border-[#4d4732]/30 flex flex-col justify-between group">
          <div>
            <div className="w-14 h-14 rounded-xl bg-[#79f5ff]/10 border border-[#79f5ff]/30 flex items-center justify-center text-[#79f5ff] mb-6 group-hover:scale-110 transition-transform">
              <Gamepad2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Jeux & Quiz de l'Élite</h3>
            <p className="text-sm text-[#d0c6ab] leading-relaxed mb-6">
              Défiez vos réflexes de développeur avec le Quiz Master, Bug Hunter et Code Runner.
            </p>
          </div>
          <button
            onClick={() => onNavigate('jeux-quiz')}
            className="text-sm font-bold text-[#79f5ff] flex items-center gap-1 hover:gap-2 transition-all"
          >
            <span>Lancer le Quiz Master</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="glass-card rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300 border border-[#4d4732]/30 flex flex-col justify-between group">
          <div>
            <div className="w-14 h-14 rounded-xl bg-[#eebab5]/10 border border-[#eebab5]/30 flex items-center justify-center text-[#eebab5] mb-6 group-hover:scale-110 transition-transform">
              <Trophy className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Projets Communautaires</h3>
            <p className="text-sm text-[#d0c6ab] leading-relaxed mb-6">
              Consultez nos réalisations en cours, accomplies et à venir. Enrichissez votre portfolio professionnel.
            </p>
          </div>
          <button
            onClick={() => onNavigate('projet')}
            className="text-sm font-bold text-[#eebab5] flex items-center gap-1 hover:gap-2 transition-all"
          >
            <span>Explorer le Showcase</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Featured Workspace Image Banner */}
      <section className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden border border-[#FFD700]/20 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <span className="text-[#FFD700] text-xs font-bold uppercase tracking-widest">Immersion & Pratique</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
              Un environnement taillé pour les Pros de la Tech
            </h2>
            <p className="text-base text-[#d0c6ab] leading-relaxed">
              Consultez la documentation MDN, maîtrisez les raccourcis de développement, et apprenez à concevoir des architectures frontend performantes et réactives.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('propos')}
                className="bg-[#ffd700] text-[#221b00] font-bold px-6 py-3 rounded-xl hover:scale-105 transition-transform active:scale-95"
              >
                En savoir plus sur l'équipe
              </button>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden border border-[#4d4732]/40 shadow-xl">
            <img 
              src="/images/a_clean_high_quality_professional_photograph_of_a_modern_workspace_with_a.png" 
              alt="Espace de travail moderne Les Pros de la Tech" 
              className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="FAQ" className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold text-white">Foire Aux Questions (FAQ)</h2>
          <p className="text-sm text-[#d0c6ab]">Toutes les réponses à vos questions sur le challenge</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              className="glass-card rounded-xl overflow-hidden border border-[#4d4732]/30 transition-all"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-5 text-left flex justify-between items-center font-bold text-white hover:text-[#FFD700] transition-colors"
              >
                <span>{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-[#FFD700] transition-transform duration-300 ${openFaq === idx ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === idx && (
                <div className="p-5 pt-0 text-sm text-[#d0c6ab] leading-relaxed border-t border-[#4d4732]/20 bg-[#1f1b10]/50 animate-in fade-in duration-200">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
