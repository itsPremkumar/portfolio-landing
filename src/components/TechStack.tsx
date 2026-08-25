"use client";

import { motion } from "framer-motion";

const technologies = [
  { name: "TypeScript", icon: "TS", color: "#3178c6" },
  { name: "React", icon: "Re", color: "#61dafb" },
  { name: "Next.js", icon: "Nx", color: "#ffffff" },
  { name: "Node.js", icon: "No", color: "#68a063" },
  { name: "Python", icon: "Py", color: "#3776ab" },
  { name: "Tailwind", icon: "Tw", color: "#06b6d4" },
  { name: "PostgreSQL", icon: "PG", color: "#336791" },
  { name: "Docker", icon: "Dk", color: "#2496ed" },
  { name: "Git", icon: "Gt", color: "#f05032" },
  { name: "AWS", icon: "Aw", color: "#ff9900" },
  { name: "Redis", icon: "Rd", color: "#dc382d" },
  { name: "GraphQL", icon: "GQ", color: "#e535ab" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

export default function TechStack() {
  return (
    <section id="tech" className="py-32 px-6 relative">
      {/* Subtle divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-space text-3xl sm:text-4xl font-bold mb-4">
            Tech <span className="text-accent">Stack</span>
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            Technologies I work with daily to ship production-grade software.
          </p>
        </motion.div>

        {/* Tech grid */}
        <motion.div
          className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          {technologies.map((tech) => (
            <motion.div
              key={tech.name}
              variants={itemVariants}
              className="group relative flex flex-col items-center gap-3 p-5 rounded-xl bg-surface/40 border border-white/5 transition-all duration-300 hover:border-white/15 hover:bg-surface/70 hover:translate-y-[-2px] cursor-default"
            >
              {/* Icon circle */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                style={{
                  backgroundColor: `${tech.color}15`,
                  color: tech.color,
                  boxShadow: `0 0 0px ${tech.color}00`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 20px ${tech.color}25`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = `0 0 0px ${tech.color}00`;
                }}
              >
                {tech.icon}
              </div>

              {/* Name */}
              <span className="text-xs text-muted group-hover:text-text transition-colors duration-300 font-medium">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
