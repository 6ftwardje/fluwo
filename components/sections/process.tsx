"use client"

import { motion } from "framer-motion"

const phases = [
  {
    number: "01",
    title: "Design",
    description: "Offer, structure, positioning",
  },
  {
    number: "02",
    title: "Build",
    description: "Website, payment funnel, course platform, recordings",
    duration: "90 days",
  },
  {
    number: "03",
    title: "Scale",
    description: "YouTube presence, ads, optimization",
    duration: "6 months",
  },
]

export function ProcessSection() {
  return (
    <section className="py-24 px-6 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="mb-16 text-3xl font-medium sm:text-4xl"
        >
          The Process
        </motion.h2>
        <div className="grid gap-12 md:grid-cols-3">
          {phases.map((phase, index) => (
            <motion.div
              key={phase.number}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
            >
              <div className="mb-4 text-sm text-accent">{phase.number}</div>
              <h3 className="mb-2 text-xl font-medium">{phase.title}</h3>
              <p className="mb-4 text-muted-foreground">{phase.description}</p>
              {phase.duration && (
                <p className="text-sm text-muted-foreground">{phase.duration}</p>
              )}
            </motion.div>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="mt-16 text-lg italic text-muted-foreground"
        >
          "I sell online courses and didn't have to do anything myself."
        </motion.p>
      </div>
    </section>
  )
}

