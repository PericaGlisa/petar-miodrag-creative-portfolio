"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const projects = [
  { name: "Klub Stolovi", url: "https://klub-stolovi.rs/" },
  { name: "Artemida Group", url: "https://artemida-group.com/" },
  { name: "Hoja Group", url: "https://hojagroup.net/en/home/" },
  { name: "MyRitualDrops", url: "https://myritualdrops.com/" },
  { name: "Marko Pantić", url: "https://markopantic.com/" },
  { name: "11550", url: "https://11550.rs/" },
  { name: "Petar Miodrag", url: "https://petarmiodrag2.xyz/" },
  { name: "MK Buchung", url: "https://mkbuchung.de/" },
  { name: "ServPro", url: "https://serv-pro.netlify.app/" },
  { name: "Marcus Academy", url: "https://admirable-bublanina-92a82d.netlify.app/" },
  { name: "Code Voyage", url: "https://vocal-gingersnap-6907d0.netlify.app/" },
  { name: "Serenity Peak", url: "https://resplendent-gnome-6a22d4.netlify.app/" },
  { name: "Digital Services", url: "https://chipper-bienenstitch-f4210e.netlify.app/" },
  { name: "Gilani Motors Logos", url: "https://gilani-motors.netlify.app/" },
  { name: "Gilani Motors Brandbook", url: "https://gilanimotors-brandbook.netlify.app/" },
  { name: "Macura Projekt", url: "https://macura-projekt.netlify.app/" },
  { name: "Pravo na pravdu", url: "https://pravo-na-pravdu.netlify.app/" },
  { name: "UPG Brandbook", url: "https://upg-brand-book.netlify.app/" },
  { name: "Multilingual Platform", url: "https://tourmaline-cupcake-f2237c.netlify.app/?script=latin" },
]

export default function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <section ref={ref} className="mb-12 sm:mb-16">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <h2 className="section-heading text-xl sm:text-2xl">Projects</h2>
        <p className="text-sm sm:text-base text-slate-300 mb-6 sm:mb-8">
          A selection of websites and applications I've designed and developed.
        </p>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
          variants={container}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
        >
          {projects.map((project, index) => (
            <motion.div key={index} variants={item}>
              <Card className="overflow-hidden h-full bg-slate-900/50 backdrop-blur-sm border-slate-800 hover:border-blue-500/50 transition-all duration-300">
                <CardContent className="p-0">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 sm:p-6 h-full"
                    aria-label={`Visit ${project.name} website`}
                  >
                    <div className="flex justify-between items-start">
                      <h3 className="text-base sm:text-lg font-medium text-white group-hover:text-blue-400 transition-colors">
                        {project.name}
                      </h3>
                      <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 text-slate-400 flex-shrink-0" />
                    </div>
                    <div className="mt-2 text-xs sm:text-sm text-slate-400 truncate">{project.url}</div>
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"></div>
                  </a>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
