"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "AgentEye",
    description:
      "Complete internet data access for AI agents — 80+ free backends, zero API keys, zero cost. Pure algorithmic solutions.",
    tags: ["TypeScript", "Node.js", "MCP", "Open Source"],
    link: "https://github.com/itsPremkumar/AgentEye",
    icon: "🔍",
  },
  {
    title: "Sproutern Hermes",
    description:
      "Open-source Next.js platform — clean, fast, and developer-friendly. Canonical domain on dpdns.org.",
    tags: ["Next.js", "React", "TypeScript", "Firebase"],
    link: "https://github.com/itsPremkumar/sproutern-hermes",
    icon: "🌱",
  },
  {
    title: "Automated Video Generator",
    description:
      "Dual-pipeline video generation: legacy Remotion path + agentic pipeline. Crash-free, verified, GPU-accelerated.",
    tags: ["Remotion", "FFmpeg", "AI", "TypeScript"],
    link: "https://github.com/itsPremkumar",
    icon: "🎬",
  },
  {
    title: "OSS Contributions",
    description:
      "Active open-source contributor — building and maintaining developer tools that scale. Clean code, tested, production-grade.",
    tags: ["Open Source", "DevTools", "Node.js", "Python"],
    link: "https://github.com/itsPremkumar",
    icon: "⚡",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-space text-3xl sm:text-4xl font-bold mb-4">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            A selection of things I&apos;ve built — from AI agents to video pipelines.
          </p>
        </motion.div>

        {/* Project grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {projects.map((project) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              variants={cardVariants}
              className="group relative p-6 rounded-2xl bg-surface/60 backdrop-blur-sm border border-white/5 transition-all duration-500 hover:border-accent/30 hover:bg-surface/80 hover:translate-y-[-2px] hover:shadow-xl hover:shadow-accent/5 focus:outline-none focus:ring-2 focus:ring-accent/40"
            >
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10">
                {/* Icon and title */}
                <div className="flex items-start gap-4 mb-3">
                  <span className="text-2xl">{project.icon}</span>
                  <div>
                    <h3 className="font-space text-lg font-semibold text-text group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-accent/8 text-accent/80 border border-accent/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Arrow indicator */}
                <div className="mt-4 flex items-center gap-1.5 text-xs text-muted group-hover:text-accent transition-colors duration-300">
                  <span>View project</span>
                  <svg
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
