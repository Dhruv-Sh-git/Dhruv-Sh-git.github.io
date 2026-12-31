import { lazy, useEffect, useState } from 'react';
import { ActivityHeatmapsSection } from './components/ActivityHeatmapsSection';
import { BlogsSection } from './components/BlogsSection';
import { CommandPalette } from './components/CommandPalette';
import { CompetitiveAndSkillsSection } from './components/CompetitiveAndSkillsSection';
import { ContactFooter } from './components/ContactFooter';
import { CredentialsStrip } from './components/CredentialsStrip';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Lazy3D } from './components/Lazy3D';
import { Navbar } from './components/Navbar';
import { OpenSourceSection } from './components/OpenSourceSection';
import { SectionHeader } from './components/SectionHeader';
import { SystemsSection } from './components/SystemsSection';

const PacketRouterGame = lazy(() =>
  import('./components/three/PacketRouterGame').then((m) => ({ default: m.PacketRouterGame })),
);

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
    <div className="min-h-screen bg-page text-fg">
      <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />
      <main>
        <HeroSection />
        <CredentialsStrip />
        <OpenSourceSection />
        <ExperienceSection />
        <SystemsSection />

        <section id="game" className="border-b border-line bg-deep py-16 sm:py-24">
          <div className="shell">
            <SectionHeader
              title="Gateway router"
              lede="A 30 second game modelled on AgentflowAI’s API gateway, Redis cache and distributed rate limiter."
            />
            <div className="mt-10 min-h-[472px] sm:min-h-[504px]">
              <Lazy3D>
                <PacketRouterGame />
              </Lazy3D>
            </div>
          </div>
        </section>

        <CompetitiveAndSkillsSection />
        <BlogsSection />
        <ActivityHeatmapsSection />
      </main>
      <ContactFooter />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}

export default App;
