import { motion } from "framer-motion";
import { RiReactjsLine } from "react-icons/ri";
import { SiMongodb, SiExpress, SiJavascript, SiTailwindcss, SiBootstrap, SiMui, SiAngular } from "react-icons/si";
import { FaNodeJs, FaGitAlt, FaGithub } from "react-icons/fa";
import { SKILL_GROUPS } from "../constants";

const icons = [
  { icon: RiReactjsLine, label: "React.js", color: "text-cyan-400" },
  { icon: SiAngular, label: "Angular.js", color: "text-red-500" },
  { icon: SiJavascript, label: "JavaScript", color: "text-yellow-400" },
  { icon: FaNodeJs, label: "Node.js", color: "text-green-500" },
  { icon: SiExpress, label: "Express.js", color: "text-neutral-200" },
  { icon: SiMongodb, label: "MongoDB", color: "text-green-400" },
  { icon: SiMui, label: "Material UI", color: "text-sky-400" },
  { icon: SiTailwindcss, label: "Tailwind CSS", color: "text-cyan-300" },
  { icon: SiBootstrap, label: "Bootstrap", color: "text-violet-400" },
  { icon: FaGitAlt, label: "Git", color: "text-orange-500" },
  { icon: FaGithub, label: "GitHub", color: "text-white" },
];

const float = (duration) => ({
  animate: {
    y: [0, -8, 0],
    transition: { duration, repeat: Infinity, ease: "easeInOut" },
  },
});

export const Technology = () => {
  return (
    <section id="skills" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-medium uppercase tracking-[0.25em] text-accent">Skills</p>
          <h2 className="section-title mt-3 text-3xl font-bold text-white sm:text-4xl">Technical Toolkit</h2>
        </motion.div>

        <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {icons.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                variants={float(2.4 + (index % 4) * 0.3)}
                animate="animate"
                whileHover={{ scale: 1.05 }}
                className="glass flex flex-col items-center gap-3 rounded-2xl px-3 py-5 shadow-card"
              >
                <Icon className={`text-4xl ${item.color}`} />
                <span className="text-center text-xs text-neutral-300 sm:text-sm">{item.label}</span>
              </motion.div>
            );
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-5 shadow-card"
            >
              <h3 className="mb-4 font-display text-lg font-semibold text-white">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-sm text-accent-soft">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
