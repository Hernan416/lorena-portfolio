import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { AmbientWaveBackdrop } from './components/AmbientWaveBackdrop';
import { HeroReel } from './components/HeroReel';
import { WorkShowcase } from './components/WorkShowcase';
import { RhythmMarquee } from './components/RhythmMarquee';
import { TimelineCraft } from './components/TimelineCraft';
import { ContactFooter } from './components/ContactFooter';
import { CinemaModal } from './components/CinemaModal';
import type { VideoProject } from './data/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<VideoProject | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      {/* Keep ancestor transform-free so position: sticky works reliably on iOS Safari & Android Chrome */}
      <div className="relative min-h-screen bg-dot-canvas">
        <AmbientWaveBackdrop />

        <div className="relative z-10">
          <Navbar />

          <main>
            <HeroReel />
            <WorkShowcase
              onSelectProject={setSelectedProject}
              isModalOpen={Boolean(selectedProject)}
            />
            <RhythmMarquee />
            <TimelineCraft />
          </main>

          <ContactFooter />
        </div>
      </div>

      <CinemaModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </MotionConfig>
  );
}

export default App;
