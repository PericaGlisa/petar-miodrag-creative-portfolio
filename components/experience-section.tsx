"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    title: "Managing Partner",
    company: "Esamurai.Net",
    location: "Belgrade",
    period: "Jun 2018 - Present",
    description:
      "Developed professional, high-end custom eCommerce stores utilizing platforms such as WordPress, WooCommerce, Magento, and Shopify. Specialize in front-end and back-end development, custom themes, SEO, and API integration. Communicate effectively with clients to ensure clarity and satisfaction throughout project lifecycles.",
  },
  {
    title: "Frontend Web Developer - Shopify Ecommerce Expert",
    company: "Shopify",
    location: "Belgrade",
    period: "May 2018 - Aug 2018",
    description:
      "Created new stores based on design templates and performed custom theme adjustments. Developed front-end improvements and optimized websites for Google PageSpeed. Addressed and resolved bugs to ensure smooth site functionality.",
  },
  {
    title: "Ecommerce Manager",
    company: "Upwork",
    location: "Belgrade",
    period: "Dec 2016 - Jul 2018",
    description:
      "Managed eCommerce maintenance and automation tasks. Executed data cleaning and manipulation projects, including bulk image resizing.",
  },
  {
    title: "Animated Videos",
    company: "Freelancer.Com",
    location: "Belgrade",
    period: "Feb 2015 - Sep 2016",
    description:
      "Produced animated videos and custom creative illustrations for various clients. Executed video production tasks including editing and motion graphics.",
  },
]

export default function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-heading text-xl sm:text-2xl">Work Experience</h2>

        <motion.div
          className="mt-6 sm:mt-8 space-y-4 sm:space-y-6"
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
        >
          {experiences.map((exp, index) => (
            <motion.div key={index} className="experience-card group" variants={item}>
              <div className="flex flex-col md:flex-row md:items-start justify-between mb-2 sm:mb-3">
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white group-hover:text-blue-400 transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-400">{exp.company}</p>
                </div>
                <div className="mt-1 md:mt-0 flex flex-wrap items-center gap-2 sm:gap-3">
                  <Badge variant="outline" className="text-xs sm:text-sm text-cyan-400 border-cyan-400/30">
                    {exp.location}
                  </Badge>
                  <span className="text-xs sm:text-sm text-slate-500">{exp.period}</span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-300">{exp.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
