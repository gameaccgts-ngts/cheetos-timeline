'use client'

import { useEffect, useState, useRef } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { timelineEvents } from '@/lib/timelineData'
import { TimelineCard } from './TimelineCard'

export function Timeline() {
  const [activeEvent, setActiveEvent] = useState<string | null>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  // Color transitions based on scroll progress
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [
      'linear-gradient(135deg, #FFE4B5 0%, #FFD700 50%, #FF8C00 100%)', // 1940s: Warm yellows
      'linear-gradient(135deg, #FF6347 0%, #FF4500 50%, #DC143C 100%)', // 1960s-80s: Orange to red
      'linear-gradient(135deg, #9932CC 0%, #8B0000 50%, #000000 100%)', // 1990s: Purple to dark
      'linear-gradient(135deg, #FF1493 0%, #FF69B4 50%, #FF6347 100%)', // 2000s: Hot pink era
      'linear-gradient(135deg, #32CD32 0%, #FF8C00 50%, #DC143C 100%)', // 2010s: Digital vibrant
      'linear-gradient(135deg, #FF0000 0%, #8B0000 50%, #000000 100%)'  // 2020s: Bold red/black
    ]
  )

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      setScrollProgress(latest)
    })
    return () => unsubscribe()
  }, [scrollYProgress])

  // Handle scroll to center events when they become active
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const eventId = entry.target.getAttribute('data-event-id')
            if (eventId) {
              setActiveEvent(eventId)
            }
          }
        })
      },
      {
        threshold: 0.5,
        rootMargin: '-20% 0px -20% 0px'
      }
    )

    const eventElements = document.querySelectorAll('[data-event-id]')
    eventElements.forEach((el) => observer.observe(el))

    return () => {
      eventElements.forEach((el) => observer.unobserve(el))
    }
  }, [])

  return (
    <motion.div 
      ref={containerRef}
      className="min-h-screen relative overflow-hidden"
      style={{ background: backgroundColor }}
    >
      {/* Background parallax effects */}
      <motion.div 
        className="absolute inset-0 opacity-20"
        style={{ 
          y: useTransform(scrollYProgress, [0, 1], ['0%', '50%']),
          scale: useTransform(scrollYProgress, [0, 1], [1, 1.2])
        }}
      >
        <div className="w-full h-full bg-gradient-radial from-white/10 to-transparent" />
      </motion.div>

      {/* Main timeline container */}
      <div className="relative max-w-6xl mx-auto px-4 py-20">
        
        {/* Central timeline line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-yellow-400 via-orange-500 to-red-600 shadow-lg">
          <motion.div 
            className="w-full bg-white/30 backdrop-blur-sm"
            style={{ 
              height: useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
            }}
          />
        </div>

        {/* Timeline events */}
        <div className="space-y-24">
          {timelineEvents.map((event, index) => (
            <motion.div
              key={event.id}
              data-event-id={event.id}
              className={`flex items-center relative ${
                event.side === 'left' 
                  ? 'justify-end pr-8 md:pr-16' 
                  : 'justify-start pl-8 md:pl-16'
              }`}
              initial={{ opacity: 0, x: event.side === 'left' ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ 
                duration: 0.8,
                delay: index * 0.1,
                ease: "easeOut"
              }}
            >
              
              {/* Connection line to center */}
              <motion.div 
                className={`absolute top-1/2 w-8 md:w-16 h-0.5 bg-gradient-to-r ${
                  event.side === 'left' 
                    ? 'right-0 from-transparent to-current' 
                    : 'left-0 from-current to-transparent'
                }`}
                style={{ color: event.color }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              />

              {/* Central timeline marker */}
              <motion.div 
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-4 border-white shadow-lg z-10"
                style={{ backgroundColor: event.color }}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ 
                  duration: 0.4, 
                  delay: 0.5,
                  type: "spring",
                  stiffness: 200 
                }}
                whileHover={{ scale: 1.2 }}
              >
                {/* Pulse effect for active events */}
                <AnimatePresence>
                  {activeEvent === event.id && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-white"
                      initial={{ scale: 1, opacity: 1 }}
                      animate={{ scale: 2, opacity: 0 }}
                      exit={{ scale: 1, opacity: 0 }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeOut"
                      }}
                    />
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Timeline card */}
              <div className={`w-full max-w-md ${event.side === 'left' ? 'mr-8 md:mr-16' : 'ml-8 md:ml-16'}`}>
                <TimelineCard 
                  event={event} 
                  isActive={activeEvent === event.id}
                  side={event.side}
                />
              </div>

            </motion.div>
          ))}
        </div>

        {/* Scroll progress indicator */}
        <motion.div 
          className="fixed top-4 right-4 w-16 h-2 bg-black/20 rounded-full overflow-hidden backdrop-blur-sm z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div 
            className="h-full bg-gradient-to-r from-yellow-400 to-red-600 rounded-full"
            style={{ 
              width: useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
            }}
          />
        </motion.div>

        {/* Year indicator */}
        <motion.div 
          className="fixed top-4 left-4 px-4 py-2 bg-black/20 text-white font-bold text-xl rounded-lg backdrop-blur-sm z-50"
          style={{
            opacity: useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0])
          }}
        >
          {Math.round(1948 + (2025 - 1948) * scrollProgress)}
        </motion.div>

      </div>
    </motion.div>
  )
}