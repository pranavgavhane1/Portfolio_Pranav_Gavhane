import { useEffect, useState } from 'react';

export default function Loader() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const steps = [10, 30, 55, 75, 90, 100];
    let i = 0;
    const interval = setInterval(() => {
      if (i < steps.length) {
        setProgress(steps[i]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 380);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#030712]"
      style={{ transition: 'opacity 0.5s ease' }}
    >
      {/* Animated rings */}
      <div className="relative w-24 h-24 mb-8">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, #00d4ff, #0066ff, transparent)',
            animation: 'rotateGrad 1.5s linear infinite',
          }}
        />
        <div className="absolute inset-[3px] rounded-full bg-[#030712] flex items-center justify-center">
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
        </div>
      </div>

      <p className="text-slate-400 text-sm font-mono mb-6 tracking-[0.2em]">
        PRANAV<span style={{ color: '#00d4ff' }}>.</span>DEV
      </p>

      {/* Progress bar */}
      <div className="w-48 h-[2px] bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #00d4ff, #0066ff)',
            boxShadow: '0 0 10px rgba(0,212,255,0.6)',
            transition: 'width 0.4s cubic-bezier(0.4,0,0.2,1)',
          }}
        />
      </div>

      <p className="text-slate-600 text-xs font-mono mt-3">{progress}%</p>
    </div>
  );
}
