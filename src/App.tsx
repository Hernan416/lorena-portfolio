import { useState } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroReel } from './components/HeroReel';
import { WorkShowcase } from './components/WorkShowcase';
import { TimelineCraft } from './components/TimelineCraft';
import { ColorGradingSlider } from './components/ColorGradingSlider';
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
        transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
        className="min-h-screen origin-top bg-[var(--bg-canvas)]"
      >
        <Navbar />

        <main>
          <HeroReel onOpenShowreel={setSelectedProject} />
          <WorkShowcase onSelectProject={setSelectedProject} />
          <TimelineCraft />
          <ColorGradingSlider />
        </main>

        <ContactFooter />
      </motion.div>

      <CinemaModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </MotionConfig>
  );
}

export default App;
