"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { GraduationCap } from "lucide-react"

export default function EducationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-heading text-xl sm:text-2xl">Education</h2>

        <motion.div
          className="mt-6 sm:mt-8 experience-card"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="flex items-start">
            <div className="mr-3 sm:mr-4 mt-1">
              <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6 text-blue-400" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-semibold text-white">University of Belgrade</h3>
              <p className="text-sm sm:text-base text-slate-400">Master's in Business/Managerial Economics</p>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">2005 - 2010</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
