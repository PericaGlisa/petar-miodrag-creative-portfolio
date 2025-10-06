"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-heading text-xl sm:text-2xl">About</h2>

        <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4 text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed">
          <p>
            Digital architect crafting elegant solutions at the intersection of design and code, specializing in rapid
            MVP development and scalable SaaS platforms.
          </p>

          <p>
            Where innovation meets execution, you'll find me transforming bold ideas into market-ready products. Tech
            visionary weaving pixels and algorithms into seamless experiences.
          </p>

          <p>
            Building tomorrow's SaaS platforms and MVPs today, while turning complex challenges into elegant,
            user-centric solutions that scale.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
