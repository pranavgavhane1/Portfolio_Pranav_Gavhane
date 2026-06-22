import { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

interface Cert {
  id: number;
  title: string;
  issuer: string;
  year: string;
  color: string;
  type: string;
  image: string;
  description: string;
}

const CERTS: Cert[] = [
  {
    id: 1,
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte (via Forage)',
    year: 'June 2026',
    color: '#00d4ff',
    type: 'Data Analytics',
    image: '/images/internships/deloitte/WhatsApp_Image_2026-06-22_at_6.07.04_PM.jpeg',
    description:
      'Certificate of Completion for Deloitte Data Analytics Job Simulation. Completed practical tasks in Data Analysis and Forensic Technology over June 2026.',
  },
  {
    id: 2,
    title: 'Certificate of Internship',
    issuer: 'CNC WebWorld Technologies Pvt Ltd',
    year: 'Jun–Aug 2025',
    color: '#0066ff',
    type: 'Full Stack Python Developer',
    image: '/images/internships/deloitte/WhatsApp_Image_2026-06-22_at_6.07.03_PM_(2).jpeg',
    description:
      'Successfully completed a 12-week internship program at CNC Webworld Technologies Pvt Ltd for the role of Full Stack Python Developer from 02-06-2025 to 22-08-2025.',
  },
  {
    id: 3,
    title: 'Certificate of Participation',
    issuer: 'QuasTech – Quorate Software Solutions',
    year: 'March 2026',
    color: '#7c3aed',
    type: 'Cyber Security Workshop',
    image: '/images/internships/deloitte/WhatsApp_Image_2026-06-22_at_6.07.03_PM_(3).jpeg',
    description:
      'Actively participated in the Cyber Security Workshop organized by Quorate Software Solutions & Technologies (QuasTech). Issued on 06/03/2026.',
  },
];

export default function Certifications() {
  const [modal, setModal] = useState<Cert | null>(null);

  return (
    <section id="certifications" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p className="text-[#00d4ff] text-sm font-mono tracking-[0.3em] mb-3 uppercase">
            Credentials
          </p>
          <h2 className="section-title gradient-text">Certifications</h2>
          <p className="section-subtitle">
            Verified credentials earned through industry programs and workshops
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {CERTS.map((cert) => (
            <div
              key={cert.id}
              className="cert-card glass rounded-2xl overflow-hidden cursor-pointer group"
              style={{ border: `1px solid ${cert.color}20` }}
              onClick={() => setModal(cert)}
            >
              {/* Certificate image */}
              <div className="relative h-52 overflow-hidden bg-slate-900">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay on hover */}
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  style={{ background: 'rgba(3,7,18,0.55)', backdropFilter: 'blur(2px)' }}
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{
                      background: `${cert.color}20`,
                      border: `1px solid ${cert.color}60`,
                    }}
                  >
                    <ZoomIn size={20} style={{ color: cert.color }} />
                  </div>
                </div>

                {/* Type badge */}
                <div className="absolute top-3 left-3">
                  <span
                    className="text-[10px] font-mono font-semibold px-2 py-1 rounded-full backdrop-blur-sm"
                    style={{
                      background: `${cert.color}25`,
                      border: `1px solid ${cert.color}50`,
                      color: cert.color,
                    }}
                  >
                    {cert.type}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="text-white font-semibold text-sm mb-1 leading-snug">
                  {cert.title}
                </h3>
                <p className="text-slate-500 text-xs mb-3 leading-relaxed">{cert.issuer}</p>
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-mono px-2.5 py-1 rounded-full"
                    style={{
                      background: `${cert.color}10`,
                      color: cert.color,
                      border: `1px solid ${cert.color}20`,
                    }}
                  >
                    {cert.year}
                  </span>
                  <span className="text-slate-600 text-[10px] font-mono">Tap to expand</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(16px)' }}
          onClick={() => setModal(null)}
        >
          <div
            className="relative max-w-2xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setModal(null)}
              className="absolute -top-10 right-0 text-slate-400 hover:text-white flex items-center gap-1.5 text-sm"
            >
              <X size={16} /> Close
            </button>

            {/* Full certificate image */}
            <div className="rounded-2xl overflow-hidden shadow-2xl mb-4">
              <img
                src={modal.image}
                alt={modal.title}
                className="w-full h-auto object-contain"
                style={{ maxHeight: '70vh' }}
              />
            </div>

            {/* Info strip */}
            <div
              className="glass rounded-xl px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              style={{ border: `1px solid ${modal.color}20` }}
            >
              <div>
                <p className="text-white font-semibold text-sm">{modal.title}</p>
                <p className="text-slate-400 text-xs mt-0.5">{modal.issuer}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span
                  className="text-xs font-mono px-3 py-1.5 rounded-full"
                  style={{
                    background: `${modal.color}10`,
                    color: modal.color,
                    border: `1px solid ${modal.color}25`,
                  }}
                >
                  {modal.year}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
