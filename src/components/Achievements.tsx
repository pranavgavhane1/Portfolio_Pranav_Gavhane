import { useEffect, useRef, useState } from 'react';
import { Trophy, Code2, Layers, GitBranch, Star, Cpu } from 'lucide-react';

interface StatProps {
  end: number;
  suffix: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: string;
  description: string;
}

const STATS: StatProps[] = [
  { end: 1, suffix: '+', label: 'Projects Built', icon: Layers, color: '#00d4ff', description: 'Real-world applications deployed' },
  { end: 15, suffix: '+', label: 'Technologies', icon: Cpu, color: '#0066ff', description: 'Languages, frameworks & tools mastered' },
  { end: 3, suffix: '+', label: 'Certifications', icon: Trophy, color: '#7c3aed', description: 'Verified credentials earned' },
  { end: 10, suffix: '+', label: 'GitHub Repos', icon: GitBranch, color: '#00ffea', description: 'Open source code contributions' },
  { end: 2, suffix: '', label: 'Internships', icon: Star, color: '#f59e0b', description: 'Industry experience programs' },
  { end: 500, suffix: '+', label: 'Hours Coding', icon: Code2, color: '#ef4444', description: 'Lines of passionate code written' },
];

function Counter({ end, suffix, color }: { end: number; suffix: string; color: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 1800;
          const start = Date.now();
          const tick = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(ease * end));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <span ref={ref} style={{ color }} className="text-4xl font-bold font-display">
      {count}{suffix}
    </span>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="text-[#00d4ff] text-sm font-mono tracking-[0.3em] mb-3 uppercase">
            Milestones
          </p>
          <h2 className="section-title gradient-text">Achievements</h2>
          <p className="section-subtitle">
            Numbers that represent my dedication and growth
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="glass rounded-2xl p-6 card-3d group"
                style={{ border: `1px solid ${stat.color}15` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
                    style={{
                      background: `${stat.color}15`,
                      border: `1px solid ${stat.color}30`,
                    }}
                  >
                    <Icon size={22} className="transition-all" style={{ color: stat.color }} />
                  </div>
                </div>

                <Counter end={stat.end} suffix={stat.suffix} color={stat.color} />
                <div className="text-white font-semibold text-sm mt-1 mb-1">{stat.label}</div>
                <div className="text-slate-500 text-xs">{stat.description}</div>

                {/* Progress bar accent */}
                <div className="mt-4 h-px w-full" style={{ background: `${stat.color}15` }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: '60%',
                      background: `linear-gradient(90deg, ${stat.color}, transparent)`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* GitHub call-to-action */}
        <div
          className="mt-10 glass rounded-2xl p-6 text-center reveal"
          style={{ border: '1px solid rgba(0,212,255,0.1)' }}
        >
          <p className="text-slate-400 text-sm mb-3">
            Explore all my projects and contributions on GitHub
          </p>
          <a
            href="https://github.com/pranavgavhane1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2 text-sm"
          >
            <GitBranch size={16} />
            View GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}
