import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function Word({ children, progress, index, total }) {
  const color = useTransform(progress, (value) => {
    const current = value * total;
    if (index < current - 0.15) return "#f8fafc";
    if (index <= current + 0.85) return "#5eead4";
    return "#64748b";
  });

  return (
    <motion.span style={{ color }} className="inline">
      {children}{" "}
    </motion.span>
  );
}

export const ScrollText = ({ text, className = "" }) => {
  const ref = useRef(null);
  const words = text.split(" ");
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.4"],
  });

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <Word key={`${word}-${index}`} progress={scrollYProgress} index={index} total={words.length}>
          {word}
        </Word>
      ))}
    </p>
  );
};
