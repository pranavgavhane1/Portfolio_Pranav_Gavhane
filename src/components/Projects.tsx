import { useState } from 'react';
import { Github, ExternalLink, Smartphone, X, ChevronRight } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    name: 'FixMate',
    subtitle: 'Smart Home Appliance Repair & Service Application',
    description:
      'FixMate is a mobile application developed to help users troubleshoot and repair household appliances efficiently. The app provides step-by-step repair guides for common appliance issues, video tutorials, estimated repair time and cost, required tools and materials, and access to nearby electricians and technicians.',
    longDescription:
      'Users can also ask questions and receive intelligent assistance for appliance-related problems through the integrated Gemini API. The application aims to simplify home appliance maintenance and provide quick access to professional services when needed.',
    features: [
      'Appliance issue diagnosis and guidance',
      'Step-by-step DIY repair instructions',
      'Video tutorials for repairs and maintenance',
      'Estimated repair time and cost information',
      'Required tools and materials list',
      'Nearby electricians and technicians finder',
      'Emergency contact and service booking options',
      'Intelligent assistance using Gemini API',
      'User-friendly and responsive mobile interface',
    ],
    tech: ['Java', 'Android Studio', 'Firebase Auth', 'Firestore', 'Gemini API', 'Google Maps API', 'XML', 'Git'],
    github: 'https://github.com/pranavgavhane1/DIY-Home-Appliance-Repair-App',
    demo: null,
    type: 'Mobile App',
    color: '#00d4ff',
    accentColor: '#0066ff',
    image: 'https://images.pexels.com/photos/8005395/pexels-photo-8005395.jpeg?auto=compress&cs=tinysrgb&w=600',
    icon: Smartphone,
  },
];

export default function Projects() {
  const [selected, setSelected] = useState<typeof PROJECTS[0] | null>(null);

  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="text-[#00d4ff] text-sm font-mono tracking-[0.3em] mb-3 uppercase">
            What I've Built
          </p>
          <h2 className="section-title gradient-text">Projects</h2>
          <p className="section-subtitle">
            Real-world applications built with passion and purpose
          </p>
        </div>

        {/* Featured Project Card */}
        {PROJECTS.map((project) => {
          const Icon = project.icon;
          return (
            <div
              key={project.id}
              className="reveal"
            >
              <div
                className="glass rounded-3xl overflow-hidden card-3d"
                style={{ border: `1px solid ${project.color}20` }}
              >
                <div className="grid lg:grid-cols-2">
                  {/* Image side */}
                  <div className="relative h-64 lg:h-auto overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-full object-cover"
                      style={{ filter: 'brightness(0.5) saturate(1.2)' }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(135deg, ${project.color}30, ${project.accentColor}20, rgba(3,7,18,0.6))`,
                      }}
                    />

                    {/* Floating app icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        className="w-24 h-24 rounded-3xl flex items-center justify-center floating"
                        style={{
                          background: `linear-gradient(135deg, ${project.color}30, ${project.accentColor}20)`,
                          border: `1px solid ${project.color}40`,
                          backdropFilter: 'blur(20px)',
                        }}
                      >
                        <Icon size={44} style={{ color: project.color }} />
                      </div>
                    </div>

                    {/* Project type badge */}
                    <div className="absolute top-4 left-4">
                      <span
                        className="text-xs font-mono px-3 py-1.5 rounded-full backdrop-blur-sm"
                        style={{
                          background: `${project.color}20`,
                          border: `1px solid ${project.color}40`,
                          color: project.color,
                        }}
                      >
                        {project.type}
                      </span>
                    </div>
                  </div>

                  {/* Content side */}
                  <div className="p-8 flex flex-col justify-between">
                    <div>
                      <h3 className="text-3xl font-bold font-display text-white mb-2">
                        {project.name}
                      </h3>
                      <p className="text-sm font-medium mb-4" style={{ color: project.color }}>
                        {project.subtitle}
                      </p>
                      <p className="text-slate-400 text-sm leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((t) => (
                          <span key={t} className="tech-badge text-xs">{t}</span>
                        ))}
                      </div>

                      {/* Top 3 features */}
                      <div className="space-y-2 mb-6">
                        {project.features.slice(0, 3).map((f, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-slate-400">
                            <ChevronRight size={14} style={{ color: project.color, flexShrink: 0 }} />
                            {f}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary flex items-center gap-2 text-xs px-5 py-2.5"
                      >
                        <Github size={14} />
                        View on GitHub
                      </a>
                      <button
                        onClick={() => setSelected(project)}
                        className="btn-primary flex items-center gap-2 text-xs px-5 py-2.5"
                      >
                        <ExternalLink size={14} />
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* "More Coming Soon" hint */}
              <div className="mt-6 text-center">
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px dashed rgba(255,255,255,0.1)',
                    color: 'rgba(255,255,255,0.3)',
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] pulse-glow" />
                  More projects coming soon — connect on GitHub for updates
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 overflow-y-auto"
          style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(12px)' }}
          onClick={() => setSelected(null)}
        >
          <div
            className="glass-strong rounded-3xl max-w-2xl w-full relative my-auto"
            style={{ border: `1px solid ${selected.color}30` }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div
              className="h-36 rounded-t-3xl relative overflow-hidden flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${selected.color}20, ${selected.accentColor}10)`,
              }}
            >
              <div className="text-center">
                <selected.icon size={40} style={{ color: selected.color }} className="mx-auto mb-2" />
                <h3 className="text-2xl font-bold text-white font-display">{selected.name}</h3>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6">
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                {selected.description} {selected.longDescription}
              </p>

              <h4 className="text-white font-semibold text-sm mb-3">Key Features</h4>
              <div className="grid sm:grid-cols-2 gap-2 mb-6">
                {selected.features.map((f, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-slate-400">
                    <span
                      className="mt-0.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: selected.color }}
                    />
                    {f}
                  </div>
                ))}
              </div>

              <h4 className="text-white font-semibold text-sm mb-3">Technologies</h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {selected.tech.map((t) => (
                  <span key={t} className="tech-badge text-xs">{t}</span>
                ))}
              </div>

              <div className="flex gap-3">
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex items-center gap-2 text-xs px-5 py-2.5 flex-1 justify-center"
                >
                  <Github size={14} /> GitHub Repository
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
