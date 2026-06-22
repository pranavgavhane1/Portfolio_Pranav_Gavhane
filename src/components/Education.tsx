import { GraduationCap, BookOpen, Award } from 'lucide-react';

const TIMELINE = [
  {
    year: '2024 – Present',
    title: 'Diploma in Computer Engineering',
    institution: 'Polytechnic College, Navi Mumbai',
    description:
      'Pursuing diploma with focus on software development, algorithms, database systems, and Android application development.',
    type: 'education',
    icon: GraduationCap,
    color: '#00d4ff',
    badge: 'Current',
  },
  {
    year: '2022 – 2024',
    title: 'Secondary Education (10th)',
    institution: 'School, Navi Mumbai',
    description:
      'Completed secondary schooling with strong foundation in mathematics, science, and logical reasoning.',
    type: 'education',
    icon: BookOpen,
    color: '#0066ff',
    badge: null,
  },
  {
    year: '2024',
    title: 'Android App Development Internship',
    institution: 'Industry Training Program',
    description:
      'Hands-on internship developing Android applications using Java, Firebase, and Google APIs. Worked on real-world projects and gained industry experience.',
    type: 'achievement',
    icon: Award,
    color: '#7c3aed',
    badge: 'Internship',
  },
  {
    year: '2024',
    title: 'FixMate – Major Project',
    institution: 'Personal Project / Academic',
    description:
      'Developed FixMate, a smart home appliance repair app integrating Gemini AI, Firebase, and Google Maps API with full Android development stack.',
    type: 'project',
    icon: Award,
    color: '#00ffea',
    badge: 'Project',
  },
];

export default function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="text-[#00d4ff] text-sm font-mono tracking-[0.3em] mb-3 uppercase">
            My Path
          </p>
          <h2 className="section-title gradient-text">Education & Journey</h2>
          <p className="section-subtitle">
            The milestones that shaped my technical foundation
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px timeline-line md:-translate-x-px" />

          <div className="space-y-10">
            {TIMELINE.map((item, i) => {
              const Icon = item.icon;
              const isLeft = i % 2 === 0;

              return (
                <div
                  key={i}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } reveal`}
                  style={{ transitionDelay: `${i * 0.15}s` }}
                >
                  {/* Content */}
                  <div
                    className={`flex-1 md:max-w-[calc(50%-2rem)] ${
                      isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'
                    } pl-14 md:pl-0`}
                  >
                    <div
                      className="glass rounded-2xl p-5 card-3d"
                      style={{ border: `1px solid ${item.color}20` }}
                    >
                      <div
                        className={`flex items-center gap-2 mb-2 ${
                          isLeft ? 'md:flex-row-reverse md:justify-start' : ''
                        }`}
                      >
                        <span
                          className="text-xs font-mono px-2 py-0.5 rounded-full"
                          style={{
                            background: `${item.color}15`,
                            color: item.color,
                            border: `1px solid ${item.color}30`,
                          }}
                        >
                          {item.year}
                        </span>
                        {item.badge && (
                          <span
                            className="text-xs font-semibold px-2 py-0.5 rounded-full"
                            style={{
                              background: `${item.color}20`,
                              color: item.color,
                            }}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-white font-semibold text-base mb-1">
                        {item.title}
                      </h3>
                      <p
                        className="text-sm font-medium mb-2"
                        style={{ color: item.color }}
                      >
                        {item.institution}
                      </p>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-3 md:left-1/2 md:-translate-x-1/2 top-5 flex items-center justify-center">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center z-10 relative"
                      style={{
                        background: `${item.color}15`,
                        border: `2px solid ${item.color}50`,
                      }}
                    >
                      <Icon size={16} style={{ color: item.color }} />
                    </div>
                  </div>

                  {/* Empty spacer for opposite side */}
                  <div className="hidden md:block flex-1" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
