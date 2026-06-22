import { Download, FileText, Eye } from 'lucide-react';

const CV_PATH = '/documents/Pranav.cv.pdf';

export default function Resume() {
  return (
    <section id="resume" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="text-[#00d4ff] text-sm font-mono tracking-[0.3em] mb-3 uppercase">
            My Resume
          </p>
          <h2 className="section-title gradient-text">Resume / CV</h2>
          <p className="section-subtitle">
            A complete overview of my qualifications, skills and experience
          </p>
        </div>

        <div className="reveal">
          {/* Card */}
          <div
            className="glass rounded-3xl overflow-hidden"
            style={{ border: '1px solid rgba(0,212,255,0.12)' }}
          >
            {/* Header */}
            <div
              className="px-6 md:px-8 py-5 flex items-center justify-between gap-4"
              style={{
                background: 'linear-gradient(135deg, rgba(0,212,255,0.08), rgba(0,102,255,0.04))',
                borderBottom: '1px solid rgba(0,212,255,0.1)',
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'rgba(0,212,255,0.12)',
                    border: '1px solid rgba(0,212,255,0.3)',
                  }}
                >
                  <FileText size={18} className="text-[#00d4ff]" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Pranav_Gavhane_CV.pdf</p>
                  <p className="text-slate-500 text-xs">
                    Computer Engineering Student · Diploma (MSBTE)
                  </p>
                </div>
              </div>
              <span
                className="text-xs font-mono px-2 py-1 rounded-full flex-shrink-0"
                style={{
                  background: 'rgba(34,197,94,0.1)',
                  color: '#22c55e',
                  border: '1px solid rgba(34,197,94,0.2)',
                }}
              >
                PDF
              </span>
            </div>

            {/* PDF Preview iframe */}
            <div className="relative" style={{ height: 520 }}>
              <iframe
                src={`${CV_PATH}#view=FitH`}
                title="Pranav Gavhane Resume"
                className="w-full h-full border-0"
                style={{ background: '#1a1a2e' }}
              />
              {/* Thin overlay to block PDF toolbar interactions on mobile */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#030712]" />
            </div>

            {/* Actions */}
            <div
              className="px-6 md:px-8 py-5 flex flex-wrap items-center justify-center gap-4"
              style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
            >
              <a
                href={CV_PATH}
                download="Pranav_Gavhane_CV.pdf"
                className="btn-primary flex items-center gap-2 text-sm"
              >
                <Download size={15} />
                Download CV
              </a>
              <a
                href={CV_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex items-center gap-2 text-sm"
              >
                <Eye size={15} />
                Open in New Tab
              </a>
            </div>
          </div>

          {/* Quick summary cards */}
          <div
            className="mt-6 glass rounded-2xl p-5"
            style={{ border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <p className="text-slate-500 text-xs font-mono tracking-widest mb-5 uppercase text-center">
              Resume Highlights
            </p>
            <div className="grid sm:grid-cols-4 gap-4 text-center">
              {[
                { label: 'Education', value: 'Diploma CE', sub: 'MSBTE · 2024-2026' },
                { label: 'SSC Score', value: '79.40%', sub: 'Maharashtra Board 2023' },
                { label: 'Internships', value: '2+', sub: 'Deloitte · CNC WebWorld' },
                { label: 'Languages', value: '3', sub: 'English · Hindi · Marathi' },
              ].map(({ label, value, sub }) => (
                <div key={label} className="space-y-1">
                  <p className="text-slate-500 text-xs">{label}</p>
                  <p
                    className="text-xl font-bold font-display"
                    style={{
                      background: 'linear-gradient(135deg, #00d4ff, #0066ff)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {value}
                  </p>
                  <p className="text-slate-500 text-[10px]">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
