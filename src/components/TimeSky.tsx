'use client';

import { useEffect, useState } from 'react';

type Phase = 'dawn' | 'day' | 'dusk' | 'night';

const SKIES: Record<Phase, { sky: string; orb: string; glow: string; label: string }> = {
  dawn: { sky: 'linear-gradient(180deg,#f6c7a8 0%,#f9dcc4 38%,#fdf1e4 70%,#ffffff 100%)', orb: '#fff1c9', glow: 'rgba(255,190,140,0.55)', label: 'Good morning' },
  day: { sky: 'linear-gradient(180deg,#8ec5ff 0%,#bfe0ff 40%,#e9f4ff 72%,#ffffff 100%)', orb: '#fffbe8', glow: 'rgba(255,240,180,0.7)', label: 'Good afternoon' },
  dusk: { sky: 'linear-gradient(180deg,#5b5ea6 0%,#c86b8a 38%,#f4b183 66%,#ffffff 100%)', orb: '#ffd9a0', glow: 'rgba(255,160,120,0.6)', label: 'Good evening' },
  night: { sky: 'linear-gradient(180deg,#0f1630 0%,#2a3563 42%,#9aa6cf 74%,#ffffff 100%)', orb: '#f3f1e6', glow: 'rgba(200,210,255,0.35)', label: 'Working late?' },
};

function phaseFor(h: number): Phase {
  if (h >= 5 && h < 9) return 'dawn';
  if (h >= 9 && h < 17) return 'day';
  if (h >= 17 && h < 20) return 'dusk';
  return 'night';
}

export default function TimeSky() {
  const [phase, setPhase] = useState<Phase>('day');
  useEffect(() => setPhase(phaseFor(new Date().getHours())), []);
  const s = SKIES[phase];

  return (
    <div aria-hidden className="absolute inset-x-0 top-0 h-[360px] sm:h-[440px] overflow-hidden pointer-events-none [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]">
      <div className="absolute inset-0 transition-[background] duration-1000" style={{ background: s.sky }} />
      {phase === 'night' && (
        <div className="absolute inset-0 opacity-70"
          style={{ backgroundImage: 'radial-gradient(1.2px 1.2px at 12% 18%,#fff,transparent),radial-gradient(1px 1px at 28% 32%,#fff,transparent),radial-gradient(1.4px 1.4px at 46% 12%,#fff,transparent),radial-gradient(1px 1px at 63% 26%,#fff,transparent),radial-gradient(1.2px 1.2px at 81% 14%,#fff,transparent),radial-gradient(1px 1px at 92% 36%,#fff,transparent),radial-gradient(1px 1px at 7% 40%,#fff,transparent)' }} />
      )}
      <div className="absolute right-[14%] top-[22%] h-16 w-16 sm:h-20 sm:w-20 rounded-full"
        style={{ background: s.orb, boxShadow: `0 0 80px 40px ${s.glow}` }} />
      {phase !== 'night' && (
        <>
          <div className="blob absolute left-[8%] top-[18%] h-10 w-44 rounded-full bg-white/70 blur-md" />
          <div className="blob absolute left-[38%] top-[30%] h-8 w-32 rounded-full bg-white/60 blur-md" style={{ animationDelay: '-5s' }} />
          <div className="blob absolute right-[30%] top-[12%] h-7 w-28 rounded-full bg-white/50 blur-md" style={{ animationDelay: '-9s' }} />
        </>
      )}
      <span className="absolute left-4 sm:left-8 top-4 sm:top-6 font-mono text-[11.5px] uppercase tracking-[0.16em] text-ink-2/70 bg-white/55 backdrop-blur rounded-full px-3 py-1">
        {s.label}<span className="hidden sm:inline"> · sky follows your local time</span>
      </span>
    </div>
  );
}
