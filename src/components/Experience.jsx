import { motion } from "framer-motion";
import { EXPERIENCES } from "../constants";

export const Experience = () => {
  return (
    <section id="experience" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-accent">Career</p>
          <h2 className="section-title mt-3 text-3xl font-bold text-white sm:text-4xl">Work Experience</h2>
        </motion.div>

        <div className="relative space-y-6 before:absolute before:left-4 before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-gradient-to-b before:from-accent before:to-transparent sm:before:left-1/2">
          {EXPERIENCES.map((experience, index) => (
            <motion.article
              key={experience.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="relative grid gap-4 sm:grid-cols-2"
            >
              <div className="pl-10 sm:pl-0 sm:pr-10 sm:text-right">
                <p className="text-sm font-medium text-accent">{experience.year}</p>
                <h3 className="mt-1 font-display text-xl font-semibold text-white">{experience.role}</h3>
                <p className="text-neutral-400">{experience.company}</p>
              </div>
              <div className="glass rounded-2xl p-5 shadow-card sm:ml-10">
                <p className="text-sm leading-7 text-neutral-300">{experience.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {experience.technologies.map((tech) => (
                    <span key={tech} className="rounded-full bg-white/5 px-3 py-1 text-xs text-gold">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <span className="absolute left-4 top-3 h-3 w-3 -translate-x-1/2 rounded-full bg-accent shadow-glow sm:left-1/2" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
