"use client"

import { motion } from "framer-motion"

export function QualificationSection() {
  return (
    <section id="criteria" className="py-24 px-6 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="mb-12 text-3xl font-medium sm:text-4xl"
        >
          Qualification
        </motion.h2>
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          >
            <h3 className="mb-4 text-lg font-medium">We work only with:</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Coaches with paying clients</li>
              <li>• Proven expertise</li>
              <li>• Willingness to hand over execution</li>
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
          >
            <h3 className="mb-4 text-lg font-medium">Not for:</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Beginners</li>
              <li>• DIY builders</li>
              <li>• People who want control over every detail</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

