import { motion } from 'framer-motion'
import { skills } from '../data/resume'

const categories = [...new Set(skills.map((s) => s.category))]

const categoryColors: Record<string, string> = {
  Backend: '#00e5ff',
  Frontend: '#a855f7',
  Language: '#f472b6',
  Cloud: '#34d399',
  DevOps: '#fbbf24',
  Database: '#60a5fa',
  Testing: '#fb7185',
  AI: '#00e5ff',
  Data: '#4ade80',
  Tools: '#94a3b8',
  Practices: '#c084fc',
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-[#00e5ff] text-sm font-medium tracking-widest uppercase mb-3">
            Skills
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold text-white">
            Tech stack & expertise
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, ci) => {
            const categorySkills = skills.filter((s) => s.category === category)
            const color = categoryColors[category] ?? '#00e5ff'

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: ci * 0.08 }}
                className="glass rounded-2xl p-6 hover:border-white/10 transition-all duration-300"
                style={{ borderColor: `${color}15` }}
              >
                <h3
                  className="text-xs font-semibold tracking-widest uppercase mb-4"
                  style={{ color }}
                >
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill, si) => (
                    <motion.span
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: ci * 0.08 + si * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      className="text-sm px-3 py-1.5 rounded-lg bg-white/4 text-white/70 border border-white/6 cursor-default hover:text-white transition-colors"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 glow-line"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 grid sm:grid-cols-3 gap-4"
        >
          {[
            { label: 'AI Model Evaluation', desc: 'Rigorous testing & quality assurance' },
            { label: 'Prompt Design & LLMs', desc: 'Optimized model performance & accuracy' },
            { label: 'Full Stack Development', desc: 'React, TypeScript & backend services' },
          ].map((item) => (
            <div key={item.label} className="text-center p-6">
              <p className="text-white font-medium mb-1">{item.label}</p>
              <p className="text-white/35 text-sm">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
