import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROJECTS } from "../constants";

function StackCard({ project, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  return (
    <div
      ref={ref}
      className="sticky flex h-[62vh] items-start sm:h-[56vh]"
      style={{ top: `${6.25 + index * 0.75}rem`, zIndex: index + 1 }}
    >
      <motion.article
        style={{ scale }}
        className="glass grid w-full overflow-hidden rounded-3xl shadow-card md:grid-cols-[minmax(0,240px)_1fr]"
      >
        <div className="relative h-44 md:h-full md:min-h-[240px]">
          <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 to-transparent md:bg-gradient-to-r" />
        </div>
        <div className="p-5 sm:p-7">
          <p className="text-sm font-medium tracking-[0.2em] text-accent">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">{project.title}</h3>
          <p className="mt-3 max-w-xl text-sm leading-7 text-neutral-300 sm:text-base">{project.description}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="rounded-full border border-white/10 px-3 py-1 text-xs text-accent-soft">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export const Projects = () => {
  return (
    <section id="projects" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-accent">Portfolio</p>
          <h2 className="section-title mt-3 text-3xl font-bold text-white sm:text-4xl">Featured Projects</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-neutral-400 sm:text-base">
            Scroll to stack the next project card on top of the last one.
          </p>
        </motion.div>

        <div>
          {PROJECTS.map((project, index) => (
            <StackCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
