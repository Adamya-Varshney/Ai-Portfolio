'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { MessageCircle } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'me', label: 'Me' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

function useIstClock() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' }).toLowerCase();
    setNow(fmt());
    const t = setInterval(() => setNow(fmt()), 20_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export default function SiteNav() {
  const [active, setActive] = useState('me');
  const clock = useIstClock();

  useEffect(() => {
    const onScroll = () => {
      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id);
        if (el && window.scrollY >= el.offsetTop - window.innerHeight * 0.4) {
          setActive(item.id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const openChat = () => window.dispatchEvent(new Event('open-chat'));

  return (
    <nav
      aria-label="Sections"
      className="fixed inset-x-0 z-40 flex justify-center px-3 pointer-events-none"
      style={{ bottom: 'calc(16px + env(safe-area-inset-bottom, 0px))' }}
    >
      <div className="flex flex-col sm:flex-row items-center gap-2 max-w-full pointer-events-auto">
        <div className="glass rounded-[18px] p-1 flex items-center gap-1 max-w-[calc(100vw-24px)] overflow-x-auto scrollbar-none">
          <button
            onClick={() => scrollTo('me')}
            aria-label="Back to top"
            className="h-9 w-9 shrink-0 rounded-[13px] overflow-hidden ring-1 ring-ink/10"
          >
            <Image src="/profile.png" alt="" width={36} height={36} className="object-cover object-[center_top_-5%] h-full w-full" />
          </button>
          {NAV_ITEMS.map(item => {
            const on = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                aria-current={on ? 'true' : undefined}
                className={`shrink-0 rounded-[13px] px-3.5 py-2 text-[14px] font-medium transition-colors duration-200 ${
                  on ? 'bg-ink text-white' : 'text-ink-2 hover:bg-ink/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="glass rounded-[18px] p-1 flex items-center gap-1 shrink-0">
          <button
            onClick={openChat}
            className="flex items-center gap-1.5 rounded-[13px] px-3.5 py-2 text-[14px] font-medium text-ink-2 hover:bg-ink/5 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Ask AI
          </button>
          <span className="h-5 w-px bg-ink/10" />
          <span className="flex items-center gap-1.5 px-3 font-mono text-[12.5px] text-ink-2 tabular-nums" title="My local time (IST)">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
            {clock ?? '--:--'}
          </span>
        </div>
      </div>
    </nav>
  );
}
