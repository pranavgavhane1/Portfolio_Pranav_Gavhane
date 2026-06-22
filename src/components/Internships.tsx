import { useState } from 'react';
import { Briefcase, Calendar, MapPin, ChevronRight, X, ZoomIn } from 'lucide-react';

interface Internship {
  id: number;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  color: string;
  description: string;
  skills: string[];
  highlights: string[];
  images: { src: string; caption: string }[];
  certificate: string;
}

const INTERNSHIPS: Internship[] = [
  {
    id: 1,
    role: 'Data Analytics Intern',
    company: 'Deloitte',
    period: 'June 2026',
    location: 'Remote (via Forage)',
    type: 'Data Analytics Simulation',
    color: '#00d4ff',
    description:
      'Completed the Deloitte Data Analytics Job Simulation on Forage, working through practical industry-level tasks covering data analysis and forensic technology — the same kind of work done by real Deloitte analysts.',
    skills: ['Data Analysis', 'Forensic Technology', 'Excel', 'Tableau', 'Data Interpretation'],
    highlights: [
      'Completed practical tasks in Data Analysis and Forensic Technology',
      'Worked through real-world Deloitte business scenarios',
      'Certificate issued by Tina McCreery, Chief HR Officer, Deloitte',
      'Verified via Forage platform',
    ],
    images: [
      {
        src: '/images/internships/deloitte/WhatsApp_Image_2026-06-22_at_6.07.04_PM.jpeg',
        caption: 'Deloitte Data Analytics Certificate',
      },
    ],
    certificate: '/images/internships/deloitte/WhatsApp_Image_2026-06-22_at_6.07.04_PM.jpeg',
  },
  {
    id: 2,
    role: 'Full Stack Python Developer',
    company: 'CNC WebWorld Technologies Pvt Ltd',
    period: 'Jun 2025 – Aug 2025',
    location: 'Mumbai, India',
    type: '12-Week Internship',
    color: '#0066ff',
    description:
      'Completed a rigorous 12-week internship program at CNC Webworld Technologies Pvt Ltd as a Full Stack Python Developer. Gained hands-on experience building and deploying full-stack web applications.',
    skills: ['Python', 'Full Stack Development', 'Web Technologies', 'Git', 'Database Management'],
    highlights: [
      '12-week intensive full stack Python development program',
      'Built and deployed real-world full stack applications',
      'Learned industry workflows and best practices',
      'Certificate signed by MD Sanjay Navale and HR Renuka Patil',
    ],
    images: [
      {
        src: '/images/internships/deloitte/WhatsApp_Image_2026-06-22_at_6.07.03_PM_(2).jpeg',
        caption: 'CNC WebWorld Internship Certificate',
      },
    ],
    certificate: '/images/internships/deloitte/WhatsApp_Image_2026-06-22_at_6.07.03_PM_(2).jpeg',
  },
];

export default function Internships() {
  const [active, setActive] = useState<Internship>(INTERNSHIPS[0]);
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  return (
    <section id="internships" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <p className="text-[#00d4ff] text-sm font-mono tracking-[0.3em] mb-3 uppercase">
            Work Experience
          </p>
          <h2 className="section-title gradient-text">Internships</h2>
          <p className="section-subtitle">
            Industry experience that shaped my professional skills
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Sidebar — company tabs */}
          <div className="space-y-3 reveal-left">
            {INTERNSHIPS.map((intern) => (
              <button
                key={intern.id}
                onClick={() => setActive(intern)}
                className={`w-full text-left glass rounded-2xl p-4 transition-all duration-300 ${
                  active.id === intern.id
                    ? 'border-opacity-100 -translate-y-0.5'
                    : 'hover:-translate-y-0.5'
                }`}
                style={{
                  border: `1px solid ${
                    active.id === intern.id ? intern.color + '40' : 'rgba(255,255,255,0.07)'
                  }`,
                  boxShadow:
                    active.id === intern.id
                      ? `0 0 30px ${intern.color}12`
                      : 'none',
                }}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{
                      background: `${intern.color}15`,
                      border: `1px solid ${intern.color}30`,
                    }}
                  >
                    <Briefcase size={16} style={{ color: intern.color }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-white font-semibold text-sm leading-snug">{intern.company}</p>
                    <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">{intern.role}</p>
                    <div className="flex items-center gap-1 mt-1.5">
                      <Calendar size={10} className="text-slate-600" />
                      <span className="text-slate-600 text-[10px] font-mono">{intern.period}</span>
                    </div>
                  </div>
                  {active.id === intern.id && (
                    <div
                      className="ml-auto w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1"
                      style={{ background: intern.color, boxShadow: `0 0 8px ${intern.color}` }}
                    />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Main detail panel */}
          <div className="lg:col-span-2 reveal-right" key={active.id}>
            <div
              className="glass rounded-2xl overflow-hidden h-full"
              style={{ border: `1px solid ${active.color}15` }}
            >
              {/* Header strip */}
              <div
                className="px-6 py-5 flex items-start justify-between gap-4"
                style={{
                  background: `linear-gradient(135deg, ${active.color}08, transparent)`,
                  borderBottom: `1px solid ${active.color}10`,
                }}
              >
                <div>
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span
                      className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full"
                      style={{
                        background: `${active.color}15`,
                        color: active.color,
                        border: `1px solid ${active.color}30`,
                      }}
                    >
                      {active.type}
                    </span>
                  </div>
                  <h3 className="text-white font-bold text-xl font-display">{active.role}</h3>
                  <p className="font-semibold text-sm mt-0.5" style={{ color: active.color }}>
                    {active.company}
                  </p>
                  <div className="flex items-center gap-4 mt-2 flex-wrap">
                    <span className="flex items-center gap-1.5 text-slate-500 text-xs">
                      <Calendar size={11} />
                      {active.period}
                    </span>
                    <span className="flex items-center gap-1.5 text-slate-500 text-xs">
                      <MapPin size={11} />
                      {active.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-5">
                {/* Description */}
                <p className="text-slate-400 text-sm leading-relaxed">{active.description}</p>

                {/* Highlights */}
                <div>
                  <p className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
                    Key Highlights
                  </p>
                  <div className="space-y-2">
                    {active.highlights.map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-slate-400">
                        <ChevronRight
                          size={13}
                          style={{ color: active.color, flexShrink: 0, marginTop: 2 }}
                        />
                        {h}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <p className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
                    Skills Gained
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {active.skills.map((s) => (
                      <span
                        key={s}
                        className="text-xs font-mono px-3 py-1.5 rounded-full"
                        style={{
                          background: `${active.color}10`,
                          color: active.color,
                          border: `1px solid ${active.color}20`,
                        }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Certificate preview */}
                <div>
                  <p className="text-white font-semibold text-xs uppercase tracking-wider mb-3">
                    Certificate
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {active.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setLightbox(img)}
                        className="group relative rounded-xl overflow-hidden aspect-video bg-slate-900 hover:ring-2 transition-all"
                        style={{ '--tw-ring-color': active.color + '60' } as React.CSSProperties}
                      >
                        <img
                          src={img.src}
                          alt={img.caption}
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                        <div
                          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{ background: 'rgba(0,0,0,0.5)' }}
                        >
                          <ZoomIn size={20} style={{ color: active.color }} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(16px)' }}
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setLightbox(null)}
              className="absolute -top-10 right-0 flex items-center gap-1.5 text-slate-400 hover:text-white text-sm"
            >
              <X size={16} /> Close
            </button>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                className="w-full h-auto object-contain"
                style={{ maxHeight: '75vh' }}
              />
            </div>
            <p className="text-slate-400 text-xs text-center mt-3">{lightbox.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
