import { motion } from 'framer-motion'
import { Building2, MapPin } from 'lucide-react'
import { experience } from '../data/resume'

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-[#00e5ff] text-sm font-medium tracking-widest uppercase mb-3">
            Experience
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold text-white">
            Where I've built
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#00e5ff]/60 via-[#a855f7]/40 to-transparent" />

          <div className="space-y-12">
            {experience.map((job, i) => (
              <motion.article
                key={job.company}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="relative pl-8 sm:pl-20"
              >
                <div className="absolute left-0 sm:left-8 top-6 -translate-x-1/2 w-3 h-3 rounded-full bg-[#00e5ff] shadow-[0_0_12px_#00e5ff88] ring-4 ring-[#06060b]" />

                <div className="glass rounded-2xl p-6 sm:p-8 hover:border-[#00e5ff]/15 transition-all duration-300 group">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Building2 size={16} className="text-[#00e5ff]/60" />
                        <span className="text-[#00e5ff] text-sm font-medium">{job.company}</span>
                      </div>
                      <h3 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold text-white group-hover:text-[#00e5ff] transition-colors">
                        {job.role}
                      </h3>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-white/50 text-sm">{job.period}</p>
                      <p className="text-white/30 text-xs flex items-center gap-1 sm:justify-end mt-0.5">
                        <MapPin size={11} />
                        {job.location}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-5">
                    {job.highlights.map((item) => (
                      <li key={item} className="flex gap-3 text-white/55 text-sm leading-relaxed">
                        <span className="text-[#00e5ff]/60 mt-1 shrink-0">▸</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full bg-[#00e5ff]/8 text-[#00e5ff]/70 border border-[#00e5ff]/15"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
