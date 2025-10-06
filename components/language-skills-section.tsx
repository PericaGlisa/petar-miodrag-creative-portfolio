"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Globe } from "lucide-react"
import { Progress } from "@/components/ui/progress"

// Define language proficiency levels
type ProficiencyLevel = "Native" | "Fluent" | "Advanced" | "Intermediate" | "Basic"

// Define language interface
interface Language {
  name: string
  proficiency: ProficiencyLevel
  proficiencyPercentage: number
}

// Sample language data - replace with your actual languages and proficiency levels
const languages: Language[] = [
  { name: "English", proficiency: "Fluent", proficiencyPercentage: 95 },
  { name: "Serbian", proficiency: "Native", proficiencyPercentage: 100 },
]

export default function LanguageSkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  // Function to get color based on proficiency
  const getProficiencyColor = (proficiency: ProficiencyLevel): string => {
    switch (proficiency) {
      case "Native":
        return "text-emerald-400"
      case "Fluent":
        return "text-blue-400"
      case "Advanced":
        return "text-cyan-400"
      case "Intermediate":
        return "text-yellow-400"
      case "Basic":
        return "text-orange-400"
      default:
        return "text-slate-400"
    }
  }

  return (
    <section ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-heading text-xl sm:text-2xl">Language Skills</h2>

        <div className="mt-4 sm:mt-6 flex items-center mb-6 sm:mb-8">
          <Globe className="h-4 w-4 sm:h-5 sm:w-5 text-blue-400 mr-2" />
          <p className="text-xs sm:text-sm text-slate-300">
            Multilingual communication skills enabling effective collaboration with international clients and teams.
          </p>
        </div>

        <motion.div
          className="space-y-4 sm:space-y-6"
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
        >
          {languages.map((language, index) => (
            <motion.div key={index} className="space-y-1 sm:space-y-2" variants={item}>
              <div className="flex justify-between items-center">
                <h3 className="text-base sm:text-lg font-medium text-white">{language.name}</h3>
                <span className={`text-xs sm:text-sm font-medium ${getProficiencyColor(language.proficiency)}`}>
                  {language.proficiency}
                </span>
              </div>
              <div className="relative">
                <Progress value={language.proficiencyPercentage} className="h-1.5 sm:h-2 bg-slate-800" />
                <div
                  className="absolute top-0 left-0 h-1.5 sm:h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-1000 ease-in-out"
                  style={{
                    width: isInView ? `${language.proficiencyPercentage}%` : "0%",
                    opacity: 0.7,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
