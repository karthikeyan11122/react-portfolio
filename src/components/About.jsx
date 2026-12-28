import { motion } from "framer-motion";
import about from "../assets/about.jpg";
import { ABOUT_TEXT, LANGUAGES, STRENGTHS } from "../constants";
import { ScrollText } from "./ScrollText";

export const About = () => {
  return (
    <section id="about" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-accent">About</p>
          <h2 className="section-title mt-3 text-3xl font-bold text-white sm:text-4xl">Who I Am</h2>
        </motion.div>

        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div className="absolute -inset-3 rounded-[1.75rem] bg-gradient-to-tr from-accent/30 to-gold/20 blur-xl" />
            <img
              src={about}
              alt="Karthikeyan K K"
              className="relative aspect-square w-full rounded-[1.75rem] object-cover object-center shadow-card"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <ScrollText text={ABOUT_TEXT} className="text-base leading-8 sm:text-lg" />

            <div className="mt-8">
              <h3 className="mb-3 font-display text-lg font-semibold text-white">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((language) => (
                  <span key={language} className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-neutral-200">
                    {language}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h3 className="mb-3 font-display text-lg font-semibold text-white">Key Strengths</h3>
              <div className="flex flex-wrap gap-2">
                {STRENGTHS.map((strength, index) => (
                  <motion.span
                    key={strength}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="rounded-full bg-accent/10 px-4 py-1.5 text-sm text-accent-soft"
                  >
                    {strength}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
