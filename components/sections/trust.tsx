"use client"

import { motion } from "framer-motion"

const points = [
  {
    title: "Scalability",
    description: "Online courses outperform 1-on-1 scalability.",
  },
  {
    title: "Time Decoupling",
    description: "Digital products decouple time from revenue.",
  },
  {
    title: "Capacity Limits",
    description: "Coaching businesses are capped by available hours.",
  },
]

export function TrustSection() {
  return (
    <section className="border-y border-border bg-muted/30 py-24 px-6 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="mb-12 text-3xl font-medium sm:text-4xl"
        >
          Trust via Reality
        </motion.h2>
        <div className="space-y-8">
          {points.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
            >
              <h3 className="mb-2 text-lg font-medium">{point.title}</h3>
              <p className="text-muted-foreground">{point.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

