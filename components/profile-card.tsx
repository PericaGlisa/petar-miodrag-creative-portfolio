"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin } from "lucide-react"

export default function ProfileCard() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isLoaded ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
    >
      <Card className="overflow-hidden bg-slate-900/50 backdrop-blur-sm border-slate-800">
        <CardContent className="p-4 sm:p-6">
          <div className="flex flex-col items-center">
            <motion.div
              className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full overflow-hidden mb-4 sm:mb-6 border-4 border-slate-700"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Image src="/profile-image.jpg" alt="Petar Glišović" fill className="object-cover" priority />
            </motion.div>

            <motion.h1
              className="text-2xl sm:text-3xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-400"
              whileHover={{ scale: 1.05 }}
            >
              Petar Glišović
            </motion.h1>

            <motion.div
              className="mt-2 sm:mt-3 text-center text-slate-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-base sm:text-lg">
                Digital craftsman designing and developing innovative SaaS products.
              </p>
              <p className="mt-2 text-xs sm:text-sm">
                From pixel-perfect interfaces to rapid MVPs, creating experiences that matter.
              </p>
              <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-slate-400 flex items-center justify-center">
                <MapPin className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                <span>Belgrade, Republic of Serbia</span>
              </p>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
