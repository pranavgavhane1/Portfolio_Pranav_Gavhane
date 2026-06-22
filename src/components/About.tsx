import { Code2, Database, Smartphone, Brain, Coffee, MapPin } from 'lucide-react';

const STATS = [
  { label: 'Projects Built', value: '5+' },
  { label: 'Technologies', value: '15+' },
  { label: 'Certifications', value: '3+' },
  { label: 'GitHub Repos', value: '10+' },
];

const INTERESTS = [
  { icon: Smartphone, label: 'Android Dev', color: '#00d4ff' },
  { icon: Code2, label: 'Web Dev', color: '#0066ff' },
  { icon: Database, label: 'Databases', color: '#7c3aed' },
  { icon: Brain, label: 'Data Analysis', color: '#00ffea' },
  { icon: Coffee, label: 'Problem Solving', color: '#f59e0b' },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <p className="text-[#00d4ff] text-sm font-mono tracking-[0.3em] mb-3 uppercase">
            Who Am I
          </p>
          <h2 className="section-title gradient-text">About Me</h2>
          <p className="section-subtitle">
            A passionate engineer building technology that makes a difference
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Text */}
          <div className="reveal-left space-y-6">
            <div
              className="glass rounded-2xl p-6"
              style={{ border: '1px solid rgba(0,212,255,0.1)' }}
            >
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={16} className="text-[#00d4ff]" />
                <span className="text-slate-400 text-sm font-mono">Nerul, Navi Mumbai, India</span>
              </div>

              <p className="text-slate-300 leading-relaxed mb-4">
                Hi, I'm <span className="text-[#00d4ff] font-semibold">Pranav Hanuman Gavhane</span>,
                a Computer Engineering student with a deep passion for building
                innovative mobile and web applications. I enjoy turning complex
                problems into simple, elegant solutions.
              </p>

              <p className="text-slate-400 leading-relaxed mb-4">
                I specialize in <span className="text-slate-200">Android development</span> using
                Java and integrate powerful APIs like Firebase and Gemini to create
                intelligent, user-centric experiences. My recent project,{' '}
                <span className="text-[#00d4ff]">FixMate</span>, is a smart home
                appliance repair app that helps thousands troubleshoot issues at home.
              </p>

              <p className="text-slate-400 leading-relaxed">
                Beyond coding, I'm passionate about data analysis, continuously
                expanding my skills in Python, SQL, and Tableau to extract insights
                from data. I believe in lifelong learning and aim to contribute
                meaningfully to the tech world.
              </p>
            </div>

            {/* Interests */}
            <div>
              <p className="text-slate-500 text-xs font-mono tracking-widest mb-3 uppercase">
                Areas of Interest
              </p>
              <div className="flex flex-wrap gap-2">
                {INTERESTS.map(({ icon: Icon, label, color }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200 hover:-translate-y-1"
                    style={{
                      background: `${color}10`,
                      border: `1px solid ${color}25`,
                      color: color,
                    }}
                  >
                    <Icon size={14} />
                    <span className="font-medium">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Stats */}
          <div className="reveal-right">
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mb-6 stagger-children">
              {STATS.map(({ label, value }) => (
                <div
                  key={label}
                  className="glass rounded-2xl p-5 text-center card-3d"
                  style={{ border: '1px solid rgba(255,255,255,0.07)' }}
                >
                  <div
                    className="text-4xl font-bold font-display mb-1"
                    style={{
                      background: 'linear-gradient(135deg, #00d4ff, #0066ff)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {value}
                  </div>
                  <div className="text-slate-400 text-sm">{label}</div>
                </div>
              ))}
            </div>

            {/* Fun facts */}
            <div
              className="glass rounded-2xl p-5"
              style={{ border: '1px solid rgba(255,255,255,0.07)' }}
            >
              <p className="text-slate-500 text-xs font-mono tracking-widest mb-4 uppercase">
                Fun Facts
              </p>
              <div className="space-y-3">
                {[
                  'Always learning something new every day',
                  'Loves building apps that solve real-world problems',
                  'Strong believer in clean, readable code',
                  'Cricket enthusiast and music lover',
                ].map((fact, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span
                      className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold mt-0.5"
                      style={{
                        background: 'rgba(0,212,255,0.15)',
                        color: '#00d4ff',
                        border: '1px solid rgba(0,212,255,0.3)',
                      }}
                    >
                      {i + 1}
                    </span>
                    <span className="text-slate-400 text-sm leading-relaxed">{fact}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
