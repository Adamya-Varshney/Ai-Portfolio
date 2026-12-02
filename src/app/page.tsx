'use client';

import SiteNav from '@/components/SiteNav';
import TimeSky from '@/components/TimeSky';
import Presentation from '@/components/presentation';
import AllProjects from '@/components/projects/AllProjects';
import Skills from '@/components/skills';
import Education from '@/components/Education';
import { Resume } from '@/components/resume';
import { Contact } from '@/components/contact';
import SectionDivider from '@/components/SectionDivider';
import ChatFloat from '@/components/chat/chat-float';

export default function Home() {
  return (
    <div className="grid-paper relative min-h-screen font-sans text-ink overflow-x-clip">
      <TimeSky />
      <SiteNav />

      <section id="me" className="relative w-full px-4 sm:px-8">
        <Presentation />
      </section>

      <section id="projects" className="w-full px-4 sm:px-8 pt-24 sm:pt-32">
        <SectionDivider label="Selected work" />
        <AllProjects />
      </section>

      <section id="skills" className="w-full px-4 sm:px-8 pt-24 sm:pt-32">
        <Skills />
      </section>

      <section id="education" className="w-full px-4 sm:px-8 pt-24 sm:pt-32">
        <Education />
      </section>

      <section id="resume" className="w-full px-4 sm:px-8 pt-24 sm:pt-32">
        <Resume />
      </section>

      <section id="contact" className="w-full px-4 sm:px-8 pt-24 sm:pt-32 pb-16">
        <Contact />
      </section>

      <footer className="w-full px-5 sm:px-12 pt-6 pb-40 sm:pb-28 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[12px] text-faint">
        <span>© {new Date().getFullYear()} Adamya Varshney</span>
        <span>Built with Next.js · Ask my AI anything</span>
      </footer>

      <ChatFloat />
    </div>
  );
}
