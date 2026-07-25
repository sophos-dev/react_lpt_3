import React, { useState } from 'react';
import { Project, ProjectCategory } from '../types';
import { X, ExternalLink, Activity, Terminal, Lock, Brain, Database, Sparkles, Users, Key, Star, Code, ShieldCheck, Bot } from 'lucide-react';

export const ProjetPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 'cloud-guardian',
      title: 'Cloud Guardian',
      category: 'en-cours',
      shortDesc: "Une plateforme de monitoring prédictif pour infrastructures distribuées, optimisée pour le temps réel.",
      longDesc: "Le projet Cloud Guardian vise à révolutionner la façon dont les administrateurs cloud interactent avec leurs environnements. En utilisant des algorithmes de machine learning avancés, le système prédit les goulots d'étranglement avant qu'ils ne surviennent. Déployé sur Kubernetes, il offre une granularité de métriques inédite.",
      tech: ['Rust', 'Kubernetes', 'Grafana', 'PyTorch'],
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLsISn-FqyQr5FYijUxMPAb838IM_7dNLL7daK5zLeckYZMYrnc02V84clPBrja2bFSmHKiuAxZhqoBfLOtGUjcUy0ttZOsJCAgEILV_1DWMDWklcMXsvixF26PyOsCJeBViRFi0diDkw9OeWyGzQ9aUoPhhpNJ6tN5TIF0nfHmGcOtrymQZKLo-bpevkKL0zCprg7GdmBo_guXBUJvACxx4Quxdpuydk5YU3EEeACgTrKK9XdvmFbVSiPVe',
      iconName: 'Activity'
    },
    {
      id: 'nexus-ide',
      title: 'Nexus IDE',
      category: 'accomplis',
      shortDesc: "Éditeur de code nouvelle génération basé sur le cloud avec collaboration en temps réel native.",
      longDesc: "Nexus IDE est le résultat d'un an de recherche sur les workflows collaboratifs. Il intègre un moteur de rendu WebGL pour une fluidité absolue et un système de pair-programming décentralisé ultra-rapide.",
      tech: ['Next.js', 'WebGL', 'WebSockets', 'Prisma'],
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLuOy7egqdBkobQ-YTkWPeORc6BYF9akdUgJnLeK0i04iDvr9H6m0T5MzuolX-O--894WHQAugEpo97-I-701HziKnAAkk_dvbLp5DPn3VNgl448zU96awgZcyNePAohGcgfHagMoZAzuhAtZJKuM3IF6FJIiXzG6cN_6Kz01XJYPPArbAWSUTwxHCHVWH9IfWi3G6FgtoBPQxFP8EUSeTDo7hJgh_IYDUOO7sXQO88m-1YNfoBO95jE35kU',
      iconName: 'Terminal'
    },
    {
      id: 'quantum-bridge',
      title: 'Quantum Bridge',
      category: 'a-venir',
      shortDesc: "Exploration des protocoles de communication sécurisés pour l'informatique quantique.",
      longDesc: "Prévu pour Q4 2026, Quantum Bridge explore les limites de la cryptographie post-quantique. Ce projet ambitieux cherche à créer un tunnel de communication insensible aux décryptages classiques.",
      tech: ['Quantum SDK', 'C++', 'Go', 'Cryptography'],
      image: '',
      iconName: 'Lock'
    },
    {
      id: 'aura-ai',
      title: 'Aura AI',
      category: 'en-cours',
      shortDesc: "Synthèse vocale émotionnelle ultra-réaliste pour les assistants de nouvelle génération.",
      longDesc: "Aura AI dépasse le simple texte-vers-parole en analysant le contexte émotionnel pour adapter le ton, le rythme et l'intonation. Développé avec une architecture Transformer propriétaire.",
      tech: ['Python', 'PyTorch', 'FastAPI', 'Docker'],
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLsISn-FqyQr5FYijUxMPAb838IM_7dNLL7daK5zLeckYZMYrnc02V84clPBrja2bFSmHKiuAxZhqoBfLOtGUjcUy0ttZOsJCAgEILV_1DWMDWklcMXsvixF26PyOsCJeBViRFi0diDkw9OeWyGzQ9aUoPhhpNJ6tN5TIF0nfHmGcOtrymQZKLo-bpevkKL0zCprg7GdmBo_guXBUJvACxx4Quxdpuydk5YU3EEeACgTrKK9XdvmFbVSiPVe',
      iconName: 'Brain'
    },
    {
      id: 'titan-db',
      title: 'Titan DB',
      category: 'accomplis',
      shortDesc: "Base de données orientée graphes distribuée pour les réseaux sociaux à large échelle.",
      longDesc: "Titan DB a été conçu pour gérer plus de 10 milliards de relations avec une latence sub-milliseconde. Son architecture sharded-first garantit une scalabilité horizontale infinie.",
      tech: ['Go', 'ScyllaDB', 'Raft Protocol', 'gRPC'],
      image: 'https://lh3.googleusercontent.com/aida/AP1WRLuOy7egqdBkobQ-YTkWPeORc6BYF9akdUgJnLeK0i04iDvr9H6m0T5MzuolX-O--894WHQAugEpo97-I-701HziKnAAkk_dvbLp5DPn3VNgl448zU96awgZcyNePAohGcgfHagMoZAzuhAtZJKuM3IF6FJIiXzG6cN_6Kz01XJYPPArbAWSUTwxHCHVWH9IfWi3G6FgtoBPQxFP8EUSeTDo7hJgh_IYDUOO7sXQO88m-1YNfoBO95jE35kU',
      iconName: 'Database'
    },
    {
      id: 'lumina-framework',
      title: 'Lumina Framework',
      category: 'a-venir',
      shortDesc: "Framework UI basé sur les shaders pour des expériences web 3D immersives.",
      longDesc: "Lumina permet aux développeurs web de créer des interfaces 3D haute performance directement dans le navigateur sans connaissances approfondies en WebGL.",
      tech: ['TypeScript', 'WebGL', 'Three.js', 'Shaders'],
      image: '',
      iconName: 'Sparkles'
    },
    {
      id: 'miame',
      title: 'Miame',
      category: 'en-cours',
      shortDesc: "Streaming en équipe, en groupe ou en famille. Partage d'accès sûr.",
      longDesc: "Miame est une plateforme innovante permettant le partage sécurisé et légal d'abonnements de streaming au sein de groupes familiaux ou d'équipes, optimisant les coûts tout en respectant les droits d'accès.",
      tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      image: 'https://miame.africa/og-image.jpg',
      iconName: 'Users'
    },
    {
      id: 'koodi',
      title: 'Koodi',
      category: 'accomplis',
      shortDesc: "Liste de codes USSD, idéale pour ne plus les retenir.",
      longDesc: "Koodi est une application mobile utilitaire qui centralise tous les codes USSD essentiels pour les services bancaires, télécoms et administratifs, fonctionnant hors-ligne pour une accessibilité maximale.",
      tech: ['Flutter', 'SQLite', 'Dart'],
      image: 'https://rudore.vercel.app/_next/image?url=%2Fkoodi.jpg&w=1920&q=75',
      iconName: 'Key'
    },
    {
      id: 'speedmaker',
      title: 'Speedmaker',
      category: 'en-cours',
      shortDesc: "Mettre les talents en lumière.",
      longDesc: "Speedmaker est une plateforme de mise en relation qui utilise l'IA pour propulser les profils techniques les plus prometteurs sur le devant de la scène, facilitant le recrutement de haut niveau.",
      tech: ['Next.js', 'OpenAI API', 'Tailwind CSS'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBY2fB97YSAnutH_w1UlxNYgPDl7IJYXzDV3F8zRCpl2-MTeYz3SfczXUMBKusTwK1in1Xl7c27THv8OMcNjFhzJcRQOporCdDpMd3cKHs_IVxSz7G-EL16qZzZYoeU1SWZCppN4etMFGXd_ccR3AixtHTB-Zr9WJRJ1rElGC3rNlReQ76HIPHgVhFtiuMoZ-6PZlidk1DQwiIDKF9R3WaRSckNOEtVD-faFc87ngU4chtzoKOiGjSMEw',
      iconName: 'Star'
    },
    {
      id: 'rudore',
      title: 'Rudore',
      category: 'a-venir',
      shortDesc: "Freelance en développement.",
      longDesc: "Rudore est une agence de développement freelance spécialisée dans les solutions sur mesure pour startups, alliant design minimaliste et excellence technique.",
      tech: ['TypeScript', 'AWS', 'Figma'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9GZgZaFaDvZlH9kubkUeOi5BuVy8rSCB4lLXLwBqfTqHzO04G15fl4lOCffSKEHQ4k51kkIAcSY5H2zqtgh6bPCT7Y7Le9brHkFqr3PZJ608mO3ujuxhXcNMAw9SOoXV-CBdkWzHR4JvLaV9EdK3BT37Ck721KJVhhlqnqJvXxPmzXdsj7GQQjNoxVJnVESk-8AEE3M7rtviTZhtc9cdvZH9mTL9uVK8OG7aN35tZ9NZbQykOj-JjNg',
      iconName: 'Code'
    },
    {
      id: 'cloud-arch',
      title: 'Cloud Arch',
      category: 'accomplis',
      shortDesc: "Optimisation d'infrastructure cloud hybride.",
      longDesc: "Ce projet a permis de réduire les coûts opérationnels de 40% pour un client majeur en migrant vers une architecture cloud hybride optimisée et hautement disponible.",
      tech: ['Terraform', 'AWS', 'Azure', 'Docker'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOPYXmokfpUTDLFO_HD0O7dX0bhvDVoVGl-tcK3grh3B4QihCg1gRy_kiXQKvhK8aRUvCZfWb4u2vP4HQrcHD8xYrE6n9I6nrUIRkdBgeNijSyibXFJwgpySXRx1QnOKMKL482qHmtwT-vA9vzMxZ5ANTjiB3oGXRi5cGsHFoi3RKj-sYNLW2DoVa59HatrlSNBBKoUnLR-StNrtvcFziFyWV4KaYMMkV66hEqP5xGX2kRjCLsOuzD2A',
      iconName: 'ShieldCheck'
    },
    {
      id: 'ai-pair',
      title: 'AI Pair',
      category: 'en-cours',
      shortDesc: "Assistant de programmation intelligent.",
      longDesc: "AI Pair est un compagnon de codage en temps réel qui suggère des optimisations algorithmiques et détecte les vulnérabilités de sécurité au fur et a mesure de la frappe.",
      tech: ['Python', 'Transformers', 'VS Code API'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBoFtySfDq161eA5oYL2db-0QFtJ7Br5q8o2j_mUxSIo4bP7cC_n4z31u7UVyaUo-WyZyGdMNKc9APya555Ok24hmAJG2jRzOVolOWg8Cx0oy4J0TW9bU5u4KU2KMYRRkzitA-5fKibs7Dplb8Lk--M8qOJPLuTM4Xq4FxUddR56UjId2s3UTlhYKmR_dbvZXiHCaJjiHnMYf7PYZipgRfytONwi88kG_tC41gyaVWz22euhlBAxPLBZQ',
      iconName: 'Bot'
    }
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  const renderBadge = (category: 'en-cours' | 'accomplis' | 'a-venir') => {
    switch (category) {
      case 'en-cours':
        return <span className="bg-[#FFD700]/10 text-[#FFD700] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded">En cours</span>;
      case 'accomplis':
        return <span className="bg-[#79f5ff]/10 text-[#79f5ff] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded">Accomplis</span>;
      case 'a-venir':
        return <span className="bg-[#4d4732]/40 text-[#d0c6ab] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded">À venir</span>;
    }
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Activity': return <Activity className="w-5 h-5 text-[#FFD700]" />;
      case 'Terminal': return <Terminal className="w-5 h-5 text-[#79f5ff]" />;
      case 'Lock': return <Lock className="w-5 h-5 text-[#d0c6ab]" />;
      case 'Brain': return <Brain className="w-5 h-5 text-[#FFD700]" />;
      case 'Database': return <Database className="w-5 h-5 text-[#79f5ff]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-[#d0c6ab]" />;
      case 'Users': return <Users className="w-5 h-5 text-[#FFD700]" />;
      case 'Key': return <Key className="w-5 h-5 text-[#79f5ff]" />;
      case 'Star': return <Star className="w-5 h-5 text-[#FFD700]" />;
      case 'Code': return <Code className="w-5 h-5 text-[#d0c6ab]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-[#79f5ff]" />;
      case 'Bot': return <Bot className="w-5 h-5 text-[#FFD700]" />;
      default: return <Code className="w-5 h-5 text-[#FFD700]" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-12">
      {/* Header */}
      <section className="text-center space-y-4 pt-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#FFD700] tracking-tight">
          Nos Projets
        </h1>
        <p className="text-base md:text-lg text-[#d0c6ab] max-w-2xl mx-auto leading-relaxed">
          Découvrez les défis relevés par notre communauté d'élite. De l'architecture cloud aux interfaces ultra-fluides.
        </p>
      </section>

      {/* Category Filter Tabs */}
      <section className="flex flex-wrap justify-center gap-3">
        {[
          { label: 'Tous', category: 'all' },
          { label: 'En cours', category: 'en-cours' },
          { label: 'Accomplis', category: 'accomplis' },
          { label: 'À venir', category: 'a-venir' }
        ].map((tab) => {
          const isActive = selectedCategory === tab.category;
          return (
            <button
              key={tab.category}
              onClick={() => setSelectedCategory(tab.category as ProjectCategory)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-[#FFD700] text-[#221b00] border border-[#FFD700] shadow-md'
                  : 'border border-[#4d4732] text-[#d0c6ab] hover:border-[#FFD700] hover:text-[#FFD700] bg-[#1f1b10]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </section>

      {/* Projects Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => setActiveModalProject(project)}
            className="glass-card rounded-xl border border-[#4d4732]/30 overflow-hidden hover:-translate-y-1 hover:border-[#FFD700]/50 transition-all duration-300 cursor-pointer flex flex-col group"
          >
            <div className="h-48 overflow-hidden bg-[#1f1b10] relative flex items-center justify-center">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  onError={(e) => {
                    // Fallback on image load error
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
              ) : (
                <div className="text-center opacity-40 space-y-2">
                  <Sparkles className="w-12 h-12 text-[#FFD700] mx-auto" />
                  <p className="text-xs text-[#d0c6ab]">Visuel en cours...</p>
                </div>
              )}
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between items-start mb-3">
                  {renderBadge(project.category)}
                  {renderIcon(project.iconName)}
                </div>
                <h3 className="text-xl font-bold text-[#FFD700] mb-2">{project.title}</h3>
                <p className="text-sm text-[#d0c6ab] leading-relaxed line-clamp-3">
                  {project.shortDesc}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-[11px] px-2 py-0.5 rounded bg-[#1f1b10] border border-[#4d4732]/40 text-[#eae2cf]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Project Details Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative bg-[#2e2a1e] rounded-2xl max-w-2xl w-full border border-[#FFD700]/30 shadow-2xl p-6 md:p-8 space-y-6 text-[#eae2cf] overflow-hidden">
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-4 right-4 p-2 text-[#d0c6ab] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <div>
              <div className="mb-3">{renderBadge(activeModalProject.category)}</div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#FFD700] leading-tight">
                {activeModalProject.title}
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#FFD700] mb-2">Description</h4>
                <p className="text-sm md:text-base text-[#eae2cf] leading-relaxed">
                  {activeModalProject.longDesc}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#FFD700] mb-2">Technologies</h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.tech.map((t, idx) => (
                    <span key={idx} className="px-3 py-1 bg-[#1f1b10] text-[#fff6df] text-xs rounded-lg border border-[#4d4732]/50 font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#4d4732]/30 flex justify-end">
              <a
                href="https://github.com/sophos-dev/LPT3"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FFD700] text-[#221b00] font-bold px-6 py-2.5 rounded-xl hover:scale-105 active:scale-95 transition-all text-sm flex items-center gap-2"
              >
                <span>Consulter le Repo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
