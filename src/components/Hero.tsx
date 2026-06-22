import { useEffect, useState } from 'react';
import { Github, Linkedin, Instagram, Mail, ChevronDown, Download } from 'lucide-react';

const ROLES = [
  'Computer Engineering Student',
  'Android App Developer',
  'Web Developer',
  'Data Analyst',
  'Problem Solver',
];

function useTypingEffect(words: string[]) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          setText(current.slice(0, charIndex + 1));
          if (charIndex + 1 === current.length) {
            setTimeout(() => setDeleting(true), 1800);
          } else {
            setCharIndex((c) => c + 1);
          }
        } else {
          setText(current.slice(0, charIndex - 1));
          if (charIndex - 1 === 0) {
            setDeleting(false);
            setWordIndex((w) => (w + 1) % words.length);
            setCharIndex(0);
          } else {
            setCharIndex((c) => c - 1);
          }
        }
      },
      deleting ? 55 : 85
    );
    return () => clearTimeout(timeout);
  }, [text, charIndex, deleting, wordIndex, words]);

  return text;
}

export default function Hero() {
  const typedText = useTypingEffect(ROLES);
  const [greeting, setGreeting] = useState('Hello');

  useEffect(() => {
    const h = new Date().getHours();
    if (h < 12) setGreeting('Good Morning');
    else if (h < 17) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated grid */}
      <div
        className="absolute inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,212,255,0.6) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,255,0.6) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,102,255,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-24 pb-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        {/* ── Text ── */}
        <div className="flex-1 text-center lg:text-left order-2 lg:order-1">
          {/* Greeting badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono tracking-wide mb-6"
            style={{
              background: 'rgba(0,212,255,0.08)',
              border: '1px solid rgba(0,212,255,0.2)',
              color: '#00d4ff',
              animation: 'fadeInUp 0.6s ease 0.1s both',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#00d4ff]"
              style={{ boxShadow: '0 0 8px rgba(0,212,255,0.8)' }}
            />
            {greeting} — Welcome to my Portfolio
          </div>

          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold font-display mb-4 leading-[1.08]"
            style={{ animation: 'fadeInUp 0.7s ease 0.25s both' }}
          >
            <span className="text-white">Pranav</span>
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #00d4ff 0%, #0066ff 55%, #7c3aed 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Gavhane
            </span>
          </h1>

          {/* Typing text */}
          <div
            className="flex items-center gap-2 justify-center lg:justify-start mb-6 h-8"
            style={{ animation: 'fadeInUp 0.7s ease 0.4s both' }}
          >
            <span className="text-lg md:text-xl text-slate-300 font-medium">{typedText}</span>
            <span
              className="typewriter-cursor inline-block w-0.5 h-6 bg-[#00d4ff]"
              style={{ boxShadow: '0 0 10px rgba(0,212,255,0.9)' }}
            />
          </div>

          <p
            className="text-slate-400 text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8"
            style={{ animation: 'fadeInUp 0.7s ease 0.5s both' }}
          >
            Passionate about crafting innovative digital solutions. Building impactful
            applications with modern technologies from{' '}
            <span className="text-[#00d4ff]">Navi Mumbai, India</span>.
          </p>

          {/* Buttons */}
          <div
            className="flex flex-wrap items-center gap-3 justify-center lg:justify-start mb-10"
            style={{ animation: 'fadeInUp 0.7s ease 0.6s both' }}
          >
            <button
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary"
            >
              View Projects
            </button>
            <a
              href="/documents/Pranav.cv.pdf"
              download="Pranav_Gavhane_CV.pdf"
              className="btn-secondary flex items-center gap-2"
            >
              <Download size={14} />
              Download CV
            </a>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-secondary"
            >
              Contact Me
            </button>
          </div>

          {/* Socials */}
          <div
            className="flex items-center gap-3 justify-center lg:justify-start"
            style={{ animation: 'fadeInUp 0.7s ease 0.7s both' }}
          >
            {[
              { href: 'https://github.com/pranavgavhane1', icon: Github, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/pranav-gavhane-202893376', icon: Linkedin, label: 'LinkedIn' },
              { href: 'https://www.instagram.com/pranavgavhane1', icon: Instagram, label: 'Instagram' },
              { href: 'mailto:gavhanepranav05@gmail.com', icon: Mail, label: 'Email' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label={label}
              >
                <Icon size={17} className="text-slate-400" />
              </a>
            ))}
          </div>
        </div>

        {/* ── Profile Photo ── */}
        <div
          className="flex-shrink-0 order-1 lg:order-2"
          style={{ animation: 'fadeInRight 0.8s ease 0.3s both' }}
        >
          <div className="relative">
            {/* Outer subtle ring — static, no rotation */}
            <div
              className="absolute inset-[-20px] rounded-full pointer-events-none"
              style={{
                border: '1px solid rgba(0,212,255,0.12)',
              }}
            />
            <div
              className="absolute inset-[-40px] rounded-full pointer-events-none"
              style={{
                border: '1px solid rgba(0,212,255,0.06)',
              }}
            />

            {/* Glow behind photo */}
            <div
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(0,102,255,0.25) 0%, transparent 70%)',
                filter: 'blur(24px)',
              }}
            />

            {/* Photo frame — gradient border, NO rotation */}
            <div
              className="relative rounded-full p-[3px]"
              style={{
                background: 'linear-gradient(145deg, #00d4ff, #0066ff, #7c3aed)',
                width: 288,
                height: 288,
              }}
            >
              <div
                className="w-full h-full rounded-full overflow-hidden bg-[#030712]"
                style={{ border: '3px solid #030712' }}
              >
                <img
                  src="/images/WhatsApp_Image_2026-06-22_at_6.07.59_PM.jpeg"
                  alt="Pranav Gavhane"
                  className="w-full h-full object-cover object-top"
                  style={{
                    filter: 'brightness(1.05) contrast(1.06) saturate(1.05)',
                    transform: 'scale(1.06)',
                    transformOrigin: 'top center',
                  }}
                />
              </div>
            </div>

            {/* Status badge */}
            <div
              className="absolute -bottom-3 left-1/2 -translate-x-1/2 glass flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap"
              style={{
                border: '1px solid rgba(0,212,255,0.25)',
                color: '#00d4ff',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-green-400"
                style={{ boxShadow: '0 0 6px rgba(34,197,94,0.8)' }}
              />
              Open to Opportunities
            </div>

            {/* Floating badge — role */}
            <div
              className="absolute -top-3 -right-6 glass rounded-xl px-3 py-2 text-xs font-mono hidden sm:block"
              style={{
                border: '1px solid rgba(0,212,255,0.2)',
                animation: 'floating 5s ease-in-out infinite',
              }}
            >
              <span className="text-[#00d4ff]">{'<'}</span>
              <span className="text-slate-300">dev</span>
              <span className="text-[#00d4ff]">{' />'}</span>
            </div>

            {/* Floating badge — location */}
            <div
              className="absolute top-1/2 -left-10 glass rounded-xl px-3 py-2 text-xs font-mono hidden lg:block"
              style={{
                border: '1px solid rgba(0,212,255,0.2)',
                animation: 'floating 5s ease-in-out infinite 2s',
              }}
            >
              <span className="text-slate-300">Mumbai </span>
              <span className="text-yellow-400">IN</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-600 hover:text-[#00d4ff] transition-colors"
        style={{ animation: 'floating 3s ease-in-out infinite' }}
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
