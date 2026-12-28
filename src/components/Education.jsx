import { motion } from "framer-motion";
import { EDUCATION, TRAINING } from "../constants";

export const Education = () => {
  return (
    <section id="education" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-accent">Learning</p>
          <h2 className="section-title mt-3 text-3xl font-bold text-white sm:text-4xl">Education & Training</h2>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-3">
          {EDUCATION.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 shadow-card"
            >
              <p className="text-sm font-medium text-accent">{item.year}</p>
              <h3 className="mt-2 font-display text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-neutral-300">{item.detail}</p>
            </motion.article>
          ))}

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -6 }}
            className="rounded-2xl border border-gold/20 bg-gradient-to-br from-gold/10 to-transparent p-6 shadow-card"
          >
            <p className="text-sm font-medium text-gold">{TRAINING.year}</p>
            <h3 className="mt-2 font-display text-xl font-semibold text-white">{TRAINING.title}</h3>
            <p className="mt-3 text-sm leading-6 text-neutral-300">{TRAINING.detail}</p>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
