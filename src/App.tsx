import { useState } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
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
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      {/* Apple iOS Sheet Depth: gently push background back when cinema lightbox opens */}
      <motion.div
        animate={
          selectedProject && !shouldReduceMotion
            ? { scale: 0.982, opacity: 0.88 }
            : { scale: 1, opacity: 1 }
        }
        transition={{ type: 'spring', bounce: 0, duration: 0.35 }}
        className="relative min-h-screen origin-top bg-dot-canvas"
      >
        <AmbientWaveBackdrop />

        <div className="relative z-10">
          <Navbar />

          <main>
            <HeroReel />
            <WorkShowcase onSelectProject={setSelectedProject} />
            <RhythmMarquee />
            <TimelineCraft />
          </main>

          <ContactFooter />
        </div>
      </motion.div>

      <CinemaModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </MotionConfig>
  );
}

export default App;
