import { useEffect, useRef, useState } from 'react';

interface Skill {
  name: string;
  level: number;
}

interface Category {
  title: string;
  color: string;
  skills: Skill[];
}

const CATEGORIES: Category[] = [
  {
    title: 'Programming',
    color: '#00d4ff',
    skills: [
      { name: 'Java', level: 85 },
      { name: 'Python', level: 72 },
      { name: 'C', level: 70 },
      { name: 'C++', level: 65 },
    ],
  },
  {
    title: 'Web Development',
    color: '#0066ff',
    skills: [
      { name: 'HTML5', level: 90 },
      { name: 'CSS3', level: 82 },
      { name: 'JavaScript', level: 75 },
      { name: 'Bootstrap', level: 80 },
    ],
  },
  {
    title: 'Mobile & Database',
    color: '#7c3aed',
    skills: [
      { name: 'Android Studio', level: 80 },
      { name: 'Firebase', level: 78 },
      { name: 'SQL / DBMS', level: 75 },
      { name: 'XML (Android UI)', level: 82 },
    ],
  },
  {
    title: 'Tools & Analytics',
    color: '#00ffea',
    skills: [
      { name: 'Git & GitHub', level: 82 },
      { name: 'VS Code', level: 90 },
      { name: 'Tableau', level: 68 },
      { name: 'Excel', level: 72 },
    ],
  },
];

const TECH_ICONS = [
  { name: 'Java', bg: '#f59e0b' },
  { name: 'Python', bg: '#3b82f6' },
  { name: 'HTML', bg: '#ef4444' },
  { name: 'CSS', bg: '#0066ff' },
  { name: 'JS', bg: '#f59e0b' },
  { name: 'Firebase', bg: '#f97316' },
  { name: 'Git', bg: '#ef4444' },
  { name: 'SQL', bg: '#8b5cf6' },
  { name: 'Android', bg: '#22c55e' },
  { name: 'Bootstrap', bg: '#7c3aed' },
];

function SkillBar({ name, level, color }: { name: string; level: number; color: string }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), 300);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div ref={ref} className="group">
      <div className="flex justify-between items-center mb-2">
        <span className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors">
          {name}
        </span>
        <span className="text-xs font-mono" style={{ color }}>
          {level}%
        </span>
      </div>
      <div className="skill-bar">
        <div
          className="skill-bar-fill"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}, ${color}80)`,
            boxShadow: `0 0 10px ${color}50`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="text-[#00d4ff] text-sm font-mono tracking-[0.3em] mb-3 uppercase">
            What I Know
          </p>
          <h2 className="section-title gradient-text">Skills & Technologies</h2>
          <p className="section-subtitle">
            A comprehensive toolkit built through hands-on projects and continuous learning
          </p>
        </div>

        {/* Tech pill cloud */}
        <div className="flex flex-wrap justify-center gap-2 mb-16 reveal">
          {TECH_ICONS.map(({ name, bg }) => (
            <div
              key={name}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{
                background: `${bg}15`,
                border: `1px solid ${bg}30`,
                color: bg,
              }}
            >
              {name}
            </div>
          ))}
        </div>

        {/* Skill categories grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="glass rounded-2xl p-5 card-3d"
              style={{ border: `1px solid ${cat.color}15` }}
            >
              {/* Category header */}
              <div className="flex items-center gap-2 mb-5">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: cat.color, boxShadow: `0 0 8px ${cat.color}` }}
                />
                <h3
                  className="font-semibold text-sm tracking-wide"
                  style={{ color: cat.color }}
                >
                  {cat.title}
                </h3>
              </div>

              <div className="space-y-4">
                {cat.skills.map((skill) => (
                  <SkillBar key={skill.name} {...skill} color={cat.color} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* APIs highlight */}
        <div className="mt-10 glass rounded-2xl p-5 reveal" style={{ border: '1px solid rgba(0,212,255,0.1)' }}>
          <p className="text-slate-500 text-xs font-mono tracking-widest mb-4 uppercase text-center">
            APIs & Platforms
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {['Gemini API', 'Google Maps API', 'Firebase Auth', 'Firestore', 'Firebase Realtime DB', 'REST APIs'].map((item) => (
              <span key={item} className="tech-badge">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
