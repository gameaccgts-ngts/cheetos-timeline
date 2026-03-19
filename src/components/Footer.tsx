'use client'

import { motion } from 'framer-motion'
import { ExternalLinkIcon, CheetosIcon } from './Icons'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <motion.footer 
      className="relative bg-gradient-to-r from-red-600 via-orange-600 to-yellow-500 text-white py-12 px-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Connection line from timeline */}
      <motion.div 
        className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-8 bg-gradient-to-t from-white/50 to-transparent"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        transition={{ duration: 1 }}
      />

      <div className="max-w-6xl mx-auto">
        
        {/* Main footer content */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          
          {/* Brand section */}
          <motion.div 
            className="text-center md:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <CheetosIcon className="w-10 h-10 text-yellow-300" />
              <span className="text-2xl font-bold">CHEETOS</span>
            </div>
            <p className="text-sm opacity-90 max-w-xs">
              Dangerously cheesy since 1948. This timeline celebrates 75+ years 
              of innovation, culture, and that unmistakable orange dust we all love.
            </p>
          </motion.div>

          {/* Timeline stats */}
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold mb-4">Timeline Stats</h3>
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-semibold text-yellow-300">25</span> Major Milestones
              </div>
              <div>
                <span className="font-semibold text-yellow-300">77</span> Years of History
              </div>
              <div>
                <span className="font-semibold text-yellow-300">36+</span> Countries Worldwide
              </div>
              <div>
                <span className="font-semibold text-yellow-300">$4B</span> Annual Sales
              </div>
            </div>
          </motion.div>

          {/* Resources */}
          <motion.div 
            className="text-center md:text-right"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-bold mb-4">Explore More</h3>
            <div className="space-y-3">
              <motion.a
                href="https://www.fritolay.com/brands/cheetos"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-end gap-2 text-sm hover:text-yellow-300 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                Official Cheetos Site
                <ExternalLinkIcon className="w-4 h-4" />
              </motion.a>
              
              <motion.a
                href="https://www.pepsico.com/brands/food-and-snacks/cheetos"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-end gap-2 text-sm hover:text-yellow-300 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                PepsiCo Brand Info
                <ExternalLinkIcon className="w-4 h-4" />
              </motion.a>

              <motion.a
                href="https://www.chester.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center md:justify-end gap-2 text-sm hover:text-yellow-300 transition-colors"
                whileHover={{ scale: 1.05 }}
              >
                Chester Cheetah
                <ExternalLinkIcon className="w-4 h-4" />
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div 
          className="border-t border-white/20 pt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm opacity-80">
              © {currentYear} Timeline created for educational purposes. 
              Cheetos® is a registered trademark of Frito-Lay North America, Inc.
            </div>
            
            <motion.div 
              className="flex items-center gap-2 text-sm font-medium"
              whileHover={{ scale: 1.02 }}
            >
              <span>Made with</span>
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  color: ['#FFF', '#FFD700', '#FF8C00', '#FFF']
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                ❤️
              </motion.div>
              <span>and Next.js</span>
            </motion.div>
          </div>
        </motion.div>

      </div>

      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10 overflow-hidden pointer-events-none">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-32 h-32"
            style={{
              right: `${-10 + i * 25}%`,
              bottom: `${-10 + (i % 2) * 20}%`,
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 2,
            }}
          >
            <CheetosIcon className="w-full h-full text-white" />
          </motion.div>
        ))}
      </div>
    </motion.footer>
  )
}