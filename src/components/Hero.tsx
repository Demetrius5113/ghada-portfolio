import { motion } from 'framer-motion'
import { ArrowDown, Mail, MapPin } from 'lucide-react'
import { LinkedInIcon } from './LinkedInIcon'
import { personal } from '../data/resume'

const roles = [
  'AI Engineer',
  'AI Evaluation Specialist',
  'AI Product Engineer',
  'Full Stack Developer',
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-24 pb-16">
      <div className="mx-auto max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex items-center gap-2 mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00e5ff] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00e5ff]" />
          </span>
          <span className="text-sm text-white/50 tracking-widest uppercase">
            Available for remote opportunities
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-[family-name:var(--font-display)] text-5xl sm:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight mb-4"
        >
          <span className="block text-white">{personal.firstName}</span>
          <span className="block gradient-text">{personal.lastName}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mb-8"
        >
          <p className="text-xl sm:text-2xl text-white/70 font-light max-w-2xl leading-relaxed">
            <span className="text-[#00e5ff] font-medium">AI Engineer</span>
            {' '}& AI Evaluation Specialist with {personal.yearsExperience}+ years driving
            model performance across retail, finance, and healthcare.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {roles.map((role, i) => (
            <motion.span
              key={role}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="text-xs sm:text-sm px-3 py-1.5 rounded-full border border-white/10 text-white/50 bg-white/3"
            >
              {role}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-wrap items-center gap-4"
        >
          <a
            href="#experience"
            className="group flex items-center gap-2 px-6 py-3 rounded-full bg-[#00e5ff] text-[#06060b] font-semibold text-sm hover:bg-[#00c8e0] transition-all duration-200 hover:shadow-[0_0_30px_#00e5ff44]"
          >
            View my work
            <ArrowDown size={16} className="group-hover:translate-y-0.5 transition-transform" />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 text-white/70 text-sm hover:border-[#00e5ff]/50 hover:text-[#00e5ff] transition-all duration-200"
          >
            <Mail size={16} />
            Get in touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex items-center gap-6 mt-12 text-white/30"
        >
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00e5ff] transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={20} />
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="hover:text-[#00e5ff] transition-colors"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
          <span className="flex items-center gap-1.5 text-sm text-white/30">
            <MapPin size={14} />
            {personal.location}
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown size={20} className="text-white/20" />
        </motion.div>
      </motion.div>
    </section>
  )
}
