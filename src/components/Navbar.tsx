import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Internships', href: '#internships' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certs', href: '#certifications' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ scrollY }: { scrollY: number }) {
  const [active, setActive] = useState('#home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.querySelector(item.href));
    const onScroll = () => {
      const scrollPos = window.scrollY + 120;
      let current = '#home';
      sections.forEach((sec, i) => {
        if (sec && (sec as HTMLElement).offsetTop <= scrollPos) {
          current = NAV_ITEMS[i].href;
        }
      });
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const isScrolled = scrollY > 50;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'glass border-b border-white/5 py-3' : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <button onClick={() => scrollTo('#home')}>
            <span
              className="text-xl font-bold font-display tracking-tight"
              style={{
                background: 'linear-gradient(135deg, #00d4ff, #0066ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              PG
            </span>
            <span className="text-slate-300 text-xl font-display font-bold tracking-tight">.dev</span>
          </button>

          {/* Desktop nav */}
          <div className="hidden xl:flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollTo(item.href)}
                className={`nav-link ${active === item.href ? 'active' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden xl:flex">
            <button onClick={() => scrollTo('#contact')} className="btn-primary text-xs px-5 py-2">
              Hire Me
            </button>
          </div>

          <button
            className="xl:hidden p-2 text-slate-400 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`mobile-menu fixed inset-y-0 right-0 w-72 z-50 glass-strong border-l border-white/10 flex flex-col pt-20 px-6 gap-1.5 xl:hidden ${
          menuOpen ? 'open' : ''
        }`}
      >
        <button className="absolute top-5 right-5 text-slate-400 hover:text-white" onClick={() => setMenuOpen(false)}>
          <X size={22} />
        </button>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.href}
            onClick={() => scrollTo(item.href)}
            className={`text-left py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
              active === item.href
                ? 'text-[#00d4ff] bg-[rgba(0,212,255,0.08)]'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {item.label}
          </button>
        ))}
        <button onClick={() => scrollTo('#contact')} className="btn-primary mt-4 text-xs py-2.5">
          Hire Me
        </button>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 xl:hidden" onClick={() => setMenuOpen(false)} />
      )}
    </>
  );
}
