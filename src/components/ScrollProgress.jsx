import { motion, useScroll, useSpring, useTransform } from "framer-motion";

const radius = 22;
const circumference = 2 * Math.PI * radius;

function Percent({ progress }) {
  const label = useTransform(progress, (value) => `${Math.round(value * 100)}`);

  return <motion.span className="text-[11px] font-semibold text-white">{label}</motion.span>;
}

export const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.3 });
  const dashOffset = useTransform(progress, (value) => circumference * (1 - value));

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-gradient-to-r from-accent via-accent-soft to-gold"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none fixed bottom-5 right-4 z-40 flex h-16 w-16 items-center justify-center sm:bottom-6 sm:right-6"
        aria-hidden="true"
      >
        <svg viewBox="0 0 56 56" className="h-16 w-16 -rotate-90">
          <circle cx="28" cy="28" r={radius} fill="rgba(5,7,13,0.72)" stroke="rgba(255,255,255,0.12)" strokeWidth="3" />
          <motion.circle
            cx="28"
            cy="28"
            r={radius}
            fill="transparent"
            stroke="#2dd4bf"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            style={{ strokeDashoffset: dashOffset }}
          />
        </svg>
        <span className="absolute flex items-center gap-0.5">
          <Percent progress={progress} />
        </span>
      </div>
    </>
  );
};
