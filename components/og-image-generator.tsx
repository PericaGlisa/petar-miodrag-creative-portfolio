"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export default function OgImageGenerator() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions for OG image (1200x630 is standard)
    canvas.width = 1200
    canvas.height = 630

    // Draw background gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height)
    gradient.addColorStop(0, "#0f172a")
    gradient.addColorStop(1, "#1e293b")
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw decorative elements
    ctx.fillStyle = "rgba(59, 130, 246, 0.1)"
    ctx.beginPath()
    ctx.arc(200, 100, 300, 0, Math.PI * 2)
    ctx.fill()

    ctx.fillStyle = "rgba(6, 182, 212, 0.1)"
    ctx.beginPath()
    ctx.arc(1000, 500, 250, 0, Math.PI * 2)
    ctx.fill()

    // Load and draw profile image
    const profileImage = new Image()
    profileImage.crossOrigin = "anonymous"
    profileImage.src = "/profile-image.jpg"

    profileImage.onload = () => {
      // Draw circular profile image
      ctx.save()
      ctx.beginPath()
      ctx.arc(300, 315, 150, 0, Math.PI * 2)
      ctx.closePath()
      ctx.clip()
      ctx.drawImage(profileImage, 150, 165, 300, 300)
      ctx.restore()

      // Draw name and title
      ctx.font = "bold 60px Inter, sans-serif"
      ctx.fillStyle = "#ffffff"
      ctx.fillText("Petar Glišović", 500, 280)

      ctx.font = "40px Inter, sans-serif"
      ctx.fillStyle = "#94a3b8"
      ctx.fillText("Digital Craftsman", 500, 350)

      // Draw tagline
      ctx.font = "30px Inter, sans-serif"
      ctx.fillStyle = "#64748b"
      ctx.fillText("SaaS Products • Web Development • Digital Experiences", 500, 420)

      // Draw border
      ctx.strokeStyle = "rgba(59, 130, 246, 0.3)"
      ctx.lineWidth = 10
      ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40)

      // Export as image
      const dataUrl = canvas.toDataURL("image/jpeg", 0.9)

      // For development purposes, you can display the image
      const img = document.createElement("img")
      img.src = dataUrl
      img.style.display = "none"
      document.body.appendChild(img)

      // In a real scenario, you would save this image to your public folder
      console.log("OG Image generated. In a real scenario, save this to public/og-image.png")
    }
  }, [])

  return <canvas ref={canvasRef} style={{ display: "none" }} />
}
