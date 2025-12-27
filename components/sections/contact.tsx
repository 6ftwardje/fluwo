"use client"

import { motion } from "framer-motion"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 sm:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="mb-6 text-3xl font-medium sm:text-4xl"
        >
          Contact
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
          className="text-muted-foreground"
        >
          For inquiries, reach out through the application form.
        </motion.p>
      </div>
    </section>
  )
}

