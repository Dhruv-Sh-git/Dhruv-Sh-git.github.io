import { useEffect, useState } from 'react';
import { ActivityHeatmapsSection } from './components/ActivityHeatmapsSection';
import { BlogsSection } from './components/BlogsSection';
import { CommandPalette } from './components/CommandPalette';
import { CompetitiveAndSkillsSection } from './components/CompetitiveAndSkillsSection';
import { ContactFooter } from './components/ContactFooter';
import { CredentialsStrip } from './components/CredentialsStrip';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OpenSourceSection } from './components/OpenSourceSection';
import { SystemsSection } from './components/SystemsSection';
import { PacketRouterGame } from './components/three/PacketRouterGame';

export function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100">
      <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />
      <main>
        <HeroSection />
        <CredentialsStrip />
        <OpenSourceSection />
        <ExperienceSection />
        <SystemsSection />

        {/* Playable 3D Systems Mini-Game */}
        <section
          id="game"
          className="border-b border-slate-800/80 bg-[#090d16] py-10 sm:py-12"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h2
                  className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Gateway Router // 3D Packet Dispatch
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
                Inspired by AgentflowAI’s API Gateway, Redis caching, and distributed rate limiting.
              </p>
            </div>
            <PacketRouterGame />
          </div>
        </section>

        <CompetitiveAndSkillsSection />
        <BlogsSection />
        <ActivityHeatmapsSection />
      </main>
      <ContactFooter />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
    </div>
  );
}

export default App;
