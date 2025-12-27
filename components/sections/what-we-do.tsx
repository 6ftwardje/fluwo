"use client"

import { motion } from "framer-motion"

export function WhatWeDoSection() {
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
          What FLUWO Does
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
          className="space-y-6 text-lg leading-relaxed text-muted-foreground"
        >
          <p>You already sell 1-on-1 coaching.</p>
          <p>We turn your knowledge into a sellable online course.</p>
          <p>You do not build, write, record, or market anything yourself.</p>
        </motion.div>
      </div>
    </section>
  )
}

