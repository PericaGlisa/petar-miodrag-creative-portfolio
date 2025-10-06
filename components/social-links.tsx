"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Globe, Mail, Phone, FileText, Twitter, Linkedin } from "lucide-react"

const socialLinks = [
  { icon: Globe, label: "Website", href: "https://petarmiodrag2.xyz/" },
  { icon: Mail, label: "Email", href: "mailto:petarglisovic@esamurai.net" },
  { icon: Phone, label: "Phone", href: "tel:381607400727" },
  { icon: FileText, label: "Resume", href: "https://petarmiodrag-digital-profile.netlify.app/" },
  { icon: Twitter, label: "Twitter", href: "https://x.com/petarmiodrag2/" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/petarglisovic/" },
]

export default function SocialLinks() {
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
    show: { opacity: 1, y: 0 },
  }

  return (
    <Card className="bg-slate-900/50 backdrop-blur-sm border-slate-800">
      <motion.div
        className="grid grid-cols-3 gap-1 sm:gap-2 p-3 sm:p-4"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {socialLinks.map((link, index) => (
          <motion.a
            key={index}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center p-2 sm:p-3 rounded-lg hover:bg-slate-800 transition-colors"
            variants={item}
            whileHover={{
              scale: 1.05,
              backgroundColor: "rgba(59, 130, 246, 0.2)",
            }}
          >
            <link.icon className="h-4 w-4 sm:h-5 sm:w-5 text-blue-400 mb-1" />
            <span className="text-[10px] sm:text-xs text-slate-300">{link.label}</span>
          </motion.a>
        ))}
      </motion.div>
    </Card>
  )
}
