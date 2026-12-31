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

const BackgroundField = lazy(() => import('./components/three/BackgroundField'));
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

  // Blocks rise in as they are scrolled to, and cards track the pointer for their glow.
  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>(
      'main section:not(#top) .shell > *, main section:not(#top) .shell > div > article, footer .shell > *',
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );
    blocks.forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });

    const onPointer = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest?.<HTMLElement>('.spot');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return (
    <div className="min-h-screen text-fg">
      <Lazy3D>
        <BackgroundField />
      </Lazy3D>
      <Navbar onOpenCommandPalette={() => setPaletteOpen(true)} />
      <main className="relative z-10">
        <HeroSection />
        <CredentialsStrip />
        <OpenSourceSection />
        <ExperienceSection />
        <SystemsSection />

        <section id="game" className="border-b border-line bg-deep/60 py-16 sm:py-24">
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
