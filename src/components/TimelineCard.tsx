'use client'

import { motion } from 'framer-motion'
import { TimelineEvent } from '@/lib/timelineData'
import { ExternalLinkIcon } from './Icons'

interface TimelineCardProps {
  event: TimelineEvent
  isActive: boolean
  side: 'left' | 'right'
}

export function TimelineCard({ event, isActive, side }: TimelineCardProps) {
  const getCategoryColor = (category: TimelineEvent['category']) => {
    switch (category) {
      case 'product': return 'bg-orange-500'
      case 'marketing': return 'bg-red-500'
      case 'corporate': return 'bg-yellow-500'
      case 'cultural': return 'bg-purple-500'
      case 'mascot': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  const getCategoryLabel = (category: TimelineEvent['category']) => {
    switch (category) {
      case 'product': return 'Product Launch'
      case 'marketing': return 'Marketing Campaign'
      case 'corporate': return 'Corporate Milestone'
      case 'cultural': return 'Cultural Impact'
      case 'mascot': return 'Mascot Evolution'
      default: return 'Milestone'
    }
  }

  return (
    <motion.div
      className={`relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border-2 transition-all duration-300 ${
        isActive 
          ? 'border-white shadow-2xl scale-105' 
          : 'border-white/30 hover:border-white/60 hover:shadow-xl'
      }`}
      style={{ 
        borderColor: isActive ? event.color : undefined,
        boxShadow: isActive ? `0 20px 40px ${event.color}20` : undefined
      }}
      whileHover={{ y: -5 }}
      layout
    >
      
      {/* Category badge */}
      <div className="flex items-center justify-between mb-4">
        <motion.div 
          className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${getCategoryColor(event.category)}`}
          whileHover={{ scale: 1.05 }}
        >
          {getCategoryLabel(event.category)}
        </motion.div>
        
        <motion.div 
          className="text-2xl font-bold"
          style={{ color: event.color }}
          animate={isActive ? { scale: [1, 1.1, 1] } : { scale: 1 }}
          transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
        >
          {event.year}
        </motion.div>
      </div>

      {/* Event content */}
      <div className="space-y-3">
        <motion.h3 
          className="text-xl font-bold text-gray-900 leading-tight"
          style={{ 
            color: isActive ? event.color : undefined 
          }}
        >
          {event.title}
        </motion.h3>

        <div className="text-sm text-gray-600 mb-2">
          {event.date}
        </div>

        <p className="text-gray-700 leading-relaxed">
          {event.description}
        </p>

        {/* Source link */}
        {event.sourceUrl && (
          <motion.a
            href={event.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium hover:underline transition-colors"
            style={{ color: event.color }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Learn More
            <ExternalLinkIcon className="w-4 h-4" />
          </motion.a>
        )}
      </div>

      {/* Decorative elements */}
      <motion.div 
        className="absolute -top-2 -right-2 w-8 h-8 rounded-full opacity-30"
        style={{ backgroundColor: event.color }}
        animate={isActive ? { 
          rotate: 360,
          scale: [1, 1.2, 1]
        } : {}}
        transition={{ 
          duration: isActive ? 3 : 0,
          repeat: isActive ? Infinity : 0,
          ease: "linear"
        }}
      />

      {/* Side indicator triangle */}
      <div 
        className={`absolute top-8 w-0 h-0 border-8 ${
          side === 'left' 
            ? '-right-4 border-l-white/90 border-y-transparent border-r-transparent' 
            : '-left-4 border-r-white/90 border-y-transparent border-l-transparent'
        }`}
        style={{ 
          borderColor: side === 'left' 
            ? `transparent transparent transparent ${isActive ? event.color : 'rgba(255,255,255,0.9)'}` 
            : `transparent ${isActive ? event.color : 'rgba(255,255,255,0.9)'} transparent transparent`
        }}
      />

    </motion.div>
  )
}