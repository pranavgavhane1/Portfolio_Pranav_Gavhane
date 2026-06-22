import { Github, Linkedin, Instagram, Mail, Heart, ArrowUp } from 'lucide-react';

const QUICK_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

const SOCIALS = [
  { href: 'https://github.com/pranavgavhane1', icon: Github, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/pranav-gavhane-202893376', icon: Linkedin, label: 'LinkedIn' },
  { href: 'https://www.instagram.com/pranavgavhane1', icon: Instagram, label: 'Instagram' },
  { href: 'mailto:gavhanepranav05@gmail.com', icon: Mail, label: 'Email' },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5">
      {/* Top gradient */}
      <div
        className="h-px w-full"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(0,212,255,0.3), rgba(0,102,255,0.3), transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span
                className="text-2xl font-bold font-display"
                style={{
                  background: 'linear-gradient(135deg, #00d4ff, #0066ff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                PG
              </span>
              <span className="text-slate-300 text-xl font-display font-bold">.dev</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-4 max-w-xs">
              My name is Pranav Gavhane. I am passionate about technology and continuously
              learning to create impactful digital experiences.
            </p>
            <div className="flex items-center gap-2">
              {SOCIALS.map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link w-9 h-9"
                  aria-label={label}
                >
                  <Icon size={15} className="text-slate-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Quick Links</h3>
            <div className="space-y-2">
              {QUICK_LINKS.map(({ label, href }) => (
                <button
                  key={label}
                  onClick={() => scrollTo(href)}
                  className="block text-slate-500 hover:text-[#00d4ff] text-sm transition-colors duration-200"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Contact</h3>
            <div className="space-y-2">
              <a
                href="mailto:gavhanepranav05@gmail.com"
                className="block text-slate-500 hover:text-[#00d4ff] text-sm transition-colors"
              >
                gavhanepranav05@gmail.com
              </a>
              <a
                href="tel:+918369310234"
                className="block text-slate-500 hover:text-white text-sm transition-colors"
              >
                +91 8369310234
              </a>
              <p className="text-slate-600 text-sm">Nerul, Navi Mumbai, India</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5 mb-6" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Pranav Hanuman Gavhane. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs flex items-center gap-1.5">
            Built with{' '}
            <Heart size={11} className="text-red-500 fill-red-500" />
            {' '}by Pranav Gavhane
          </p>
        </div>
      </div>
    </footer>
  );
}
