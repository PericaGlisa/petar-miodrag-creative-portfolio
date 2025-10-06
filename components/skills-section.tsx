"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

const skills = [
  { name: "WordPress Development", color: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" },
  { name: "Shopify", color: "bg-green-500/20 text-green-400 border-green-500/30" },
  { name: "Magento", color: "bg-orange-500/20 text-orange-400 border-orange-500/30" },
  { name: "Front-end Development", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
  { name: "Back-end Development", color: "bg-blue-600/20 text-blue-400 border-blue-600/30" },
  { name: "API Integration", color: "bg-red-500/20 text-red-400 border-red-500/30" },
  { name: "Creative Communication", color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30" },
  { name: "Mobile-Ready Websites", color: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30" },
  { name: "Advertising", color: "bg-pink-500/20 text-pink-400 border-pink-500/30" },
  { name: "Marketing Strategy", color: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30" },
  { name: "Online Advertising", color: "bg-teal-500/20 text-teal-400 border-teal-500/30" },
  { name: "Digital Marketing", color: "bg-violet-500/20 text-violet-400 border-violet-500/30" },
  { name: "Public Relations", color: "bg-amber-500/20 text-amber-400 border-amber-500/30" },
  { name: "Brand Promotion and Selling", color: "bg-lime-500/20 text-lime-400 border-lime-500/30" },
  { name: "Leadership", color: "bg-rose-500/20 text-rose-400 border-rose-500/30" },
  { name: "Relationship Marketing", color: "bg-fuchsia-500/20 text-fuchsia-400 border-fuchsia-500/30" },
]

export default function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 200 } },
  }

  return (
    <section ref={ref} className="mb-12 sm:mb-16">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-heading text-xl sm:text-2xl">Skills</h2>

        <motion.div
          className="mt-6 sm:mt-8 flex flex-wrap gap-2 sm:gap-3"
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className={`skill-tag border text-xs sm:text-sm ${skill.color}`}
              variants={item}
              whileHover={{ scale: 1.1 }}
            >
              {skill.name}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
