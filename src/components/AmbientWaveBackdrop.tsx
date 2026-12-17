import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'motion/react';

export function AmbientWaveBackdrop() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.7,
  });

  const waveOneY = useTransform(smoothScroll, [0, 1], ['0%', '-10%']);
  const waveTwoY = useTransform(smoothScroll, [0, 1], ['0%', '12%']);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Upper warm sunlit wave — scroll parallax + GPU drift */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: waveOneY }}
        className="absolute -top-16 -left-[12%] w-[124%] opacity-90"
      >
        <div className={shouldReduceMotion ? '' : 'wave-drift-slow'}>
          <svg
            viewBox="0 0 1440 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-[260px] w-full sm:h-[380px]"
            preserveAspectRatio="none"
          >
            <path
              d="M0 160C220 90 410 245 720 175C1030 105 1210 225 1440 150V0H0V160Z"
              fill="url(#warmWaveTop)"
            />
            <defs>
              <linearGradient
                id="warmWaveTop"
                x1="0"
                y1="0"
                x2="1440"
                y2="340"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#E6B229" stopOpacity="0.14" />
                <stop offset="0.5" stopColor="#D69C16" stopOpacity="0.08" />
                <stop offset="1" stopColor="#E8D7B8" stopOpacity="0.14" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </motion.div>

      {/* Mid-lower gentle opposing wave */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: waveTwoY }}
        className="absolute top-[46%] -left-[14%] w-[128%] opacity-85"
      >
        <div className={shouldReduceMotion ? '' : 'wave-drift-reverse'}>
          <svg
            viewBox="0 0 1440 360"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-[240px] w-full sm:h-[360px]"
            preserveAspectRatio="none"
          >
            <path
              d="M0 190C260 270 490 95 760 175C1030 255 1220 120 1440 185V360H0V190Z"
              fill="url(#warmWaveMid)"
            />
            <defs>
              <linearGradient
                id="warmWaveMid"
                x1="0"
                y1="80"
                x2="1440"
                y2="320"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#DFC9A4" stopOpacity="0.16" />
                <stop offset="0.52" stopColor="#DDA41B" stopOpacity="0.11" />
                <stop offset="1" stopColor="#FAF8F4" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
