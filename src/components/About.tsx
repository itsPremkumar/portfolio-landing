"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Years Experience", value: "3+" },
  { label: "Projects Shipped", value: "10+" },
  { label: "GitHub Repos", value: "20+" },
  { label: "Technologies", value: "15+" },
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6 relative">
      {/* Subtle divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Avatar & visual */}
          <motion.div
            className="relative flex justify-center lg:justify-start"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              {/* Avatar placeholder */}
              <div className="w-64 h-64 rounded-3xl bg-gradient-to-br from-surface to-bg border border-white/10 flex items-center justify-center overflow-hidden glow-accent">
                <div className="text-center">
                  <div className="text-6xl mb-3">👨‍💻</div>
                  <span className="text-sm text-muted font-medium">Prem Kumar</span>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-3 -right-3 w-6 h-6 bg-accent/20 rounded-lg blur-sm" />
              <div className="absolute -bottom-3 -left-3 w-8 h-8 bg-blue-600/15 rounded-full blur-md" />
            </div>
          </motion.div>

          {/* Bio content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h2 className="font-space text-3xl sm:text-4xl font-bold mb-6">
              About <span className="text-accent">Me</span>
            </h2>

            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                I&apos;m a full-stack developer with a passion for building tools that
                make developers&apos; lives easier. From AI-powered data access layers
                to automated video generation pipelines, I focus on solving real
                problems with clean, performant code.
              </p>
              <p>
                My approach is systematic and empirical — I verify everything, ship
                crash-free code, and never settle for &quot;good enough&quot; when
                production-grade is achievable. Open source is at the heart of what I do.
              </p>
              <p>
                When I&apos;m not coding, I&apos;m exploring new architectures,
                contributing to the developer community, or finding ways to eliminate
                dependencies and complexity.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="p-4 rounded-xl bg-surface/50 border border-white/5 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                >
                  <div className="font-space text-2xl font-bold text-accent mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
