import { useState } from 'react';
import { Github, Linkedin, Instagram, Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/pranavgavhane1',
    icon: Github,
    color: '#ffffff',
    username: '@pranavgavhane1',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/pranav-gavhane-202893376',
    icon: Linkedin,
    color: '#0077b5',
    username: 'Pranav Gavhane',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/pranavgavhane1',
    icon: Instagram,
    color: '#e1306c',
    username: '@pranavgavhane1',
  },
  {
    label: 'Email',
    href: 'mailto:gavhanepranav05@gmail.com',
    icon: Mail,
    color: '#00d4ff',
    username: 'gavhanepranav05@gmail.com',
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="text-[#00d4ff] text-sm font-mono tracking-[0.3em] mb-3 uppercase">
            Get In Touch
          </p>
          <h2 className="section-title gradient-text">Contact Me</h2>
          <p className="section-subtitle">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left — Info */}
          <div className="reveal-left space-y-5">
            {/* Contact info cards */}
            {[
              { icon: Mail, label: 'Email', value: 'gavhanepranav05@gmail.com', href: 'mailto:gavhanepranav05@gmail.com', color: '#00d4ff' },
              { icon: Phone, label: 'Phone', value: '+91 8369310234', href: 'tel:+918369310234', color: '#0066ff' },
              { icon: MapPin, label: 'Location', value: 'Nerul, Navi Mumbai, India', href: null, color: '#7c3aed' },
            ].map(({ icon: Icon, label, value, href, color }) => (
              <div
                key={label}
                className="glass rounded-2xl p-4 flex items-center gap-4 group hover:-translate-y-1 transition-transform"
                style={{ border: `1px solid ${color}15` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                  style={{ background: `${color}15`, border: `1px solid ${color}30` }}
                >
                  <Icon size={20} style={{ color }} />
                </div>
                <div>
                  <p className="text-slate-500 text-xs mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-white text-sm font-medium hover:underline" style={{ textDecorationColor: color }}>
                      {value}
                    </a>
                  ) : (
                    <p className="text-white text-sm font-medium">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social links */}
            <div
              className="glass rounded-2xl p-5"
              style={{ border: '1px solid rgba(255,255,255,0.06)' }}
            >
              <p className="text-slate-500 text-xs font-mono tracking-widest mb-4 uppercase">
                Connect With Me
              </p>
              <div className="grid grid-cols-2 gap-3">
                {SOCIALS.map(({ label, href, icon: Icon, color, username }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 hover:-translate-y-1"
                    style={{
                      background: `${color}08`,
                      border: `1px solid ${color}15`,
                    }}
                  >
                    <Icon size={16} style={{ color }} />
                    <div>
                      <p className="text-white text-xs font-medium">{label}</p>
                      <p className="text-slate-500 text-[10px] truncate">{username}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="reveal-right">
            <div
              className="glass rounded-2xl p-6"
              style={{ border: '1px solid rgba(0,212,255,0.1)' }}
            >
              <h3 className="text-white font-semibold text-base mb-5">Send a Message</h3>

              {sent ? (
                <div className="text-center py-10">
                  <CheckCircle size={48} className="text-green-400 mx-auto mb-3" />
                  <p className="text-white font-semibold mb-1">Message Sent!</p>
                  <p className="text-slate-400 text-sm">I'll get back to you very soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-slate-400 text-xs mb-1.5 block">Your Name</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="John Doe"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 text-xs mb-1.5 block">Email Address</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="john@example.com"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-400 text-xs mb-1.5 block">Subject</label>
                    <input
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Project collaboration, hiring, etc."
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="text-slate-400 text-xs mb-1.5 block">Message</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Hi Pranav, I'd like to discuss..."
                      className="form-input resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-sm disabled:opacity-70"
                  >
                    {sending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
