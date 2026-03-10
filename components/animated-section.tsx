"use client"

import { useEffect, useRef, useState, ReactNode } from "react"
import { cn } from "@/lib/utils"

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  animation?: "fade-up" | "fade-left" | "fade-right" | "scale"
  delay?: number
}

export function AnimatedSection({
  children,
  className,
  animation = "fade-up",
  delay = 0,
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true)
          }, delay)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [delay])

  const getAnimationStyles = () => {
    if (!isVisible) {
      return {
        opacity: 0,
        transform: animation === "fade-up" ? "translateY(30px)" :
                   animation === "fade-left" ? "translateX(-30px)" :
                   animation === "fade-right" ? "translateX(30px)" :
                   "scale(0.95)",
      }
    }
    return {
      opacity: 1,
      transform: "translateY(0) translateX(0) scale(1)",
    }
  }

  return (
    <div
      ref={ref}
      className={cn(className)}
      style={{
        ...getAnimationStyles(),
        transition: "opacity 0.6s ease-out, transform 0.6s ease-out",
      }}
    >
      {children}
    </div>
  )
}
