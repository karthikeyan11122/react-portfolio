import { motion } from "framer-motion";
import { HERO_CONTENT, PROFILE, STATS } from "../constants";
import profilePic from "../assets/profile.jpg";

const fadeUp = (delay = 0) => ({
  hidden: { y: 28, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, delay, ease: "easeOut" },
  },
});

export const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-24">
      <div className="orb left-[-80px] top-24 h-56 w-56 bg-accent/20" />
      <div className="orb right-[-60px] top-40 h-64 w-64 bg-gold/15" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <motion.p
            variants={fadeUp(0)}
            initial="hidden"
            animate="visible"
            className="mb-4 inline-flex rounded-full border border-accent/30 bg-accent/10 px-4 py-1 text-sm font-medium text-accent-soft"
          >
            Available for full-stack roles
          </motion.p>

          <h1 className="section-title text-4xl font-bold leading-tight text-white sm:text-5xl xl:text-6xl">
            <span className="block">
              {"Karthikeyan".split("").map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.04 * index }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </span>
            <span className="mt-1 block text-accent">
              {"KK".split("").map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.45 + index * 0.08 }}
                  className="mr-3 inline-block"
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          </h1>

          <p className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
            {PROFILE.role.split(" ").map((word, index) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.12 }}
                className="mr-2 inline-block bg-gradient-to-r from-accent-soft via-white to-gold bg-clip-text text-transparent"
              >
                {word}
              </motion.span>
            ))}
          </p>

          <p className="mt-6 max-w-xl text-base leading-7 text-neutral-300 sm:text-lg">
            {HERO_CONTENT.split(" ").map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 1 + index * 0.02 }}
                className="mr-[0.35em] inline-block"
              >
                {word}
              </motion.span>
            ))}
          </p>

          <motion.div
            variants={fadeUp(0.4)}
            initial="hidden"
            animate="visible"
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#projects"
              onClick={(event) => {
                event.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
                window.history.replaceState(null, "", "#projects");
              }}
              className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink-950 transition hover:bg-accent-soft"
            >
              View Projects
            </a>
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
                window.history.replaceState(null, "", "#contact");
              }}
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp(0.5)}
            initial="hidden"
            animate="visible"
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl px-3 py-4 text-center shadow-glow">
                <p className="font-display text-xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-xs text-neutral-400">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-xl"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/40 via-transparent to-gold/30 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-card">
              <img
                src={profilePic}
                alt={PROFILE.name}
                className="aspect-[5/4] w-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent p-5">
                <p className="font-display text-lg font-semibold text-white">{PROFILE.role}</p>
                <p className="text-sm text-neutral-300">{PROFILE.location} · {PROFILE.experience}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
