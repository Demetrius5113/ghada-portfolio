import { motion } from 'framer-motion'
import { summary, education } from '../data/resume'

const stats = [
  { value: '8+', label: 'Years Experience' },
  { value: '3', label: 'Industries Served' },
  { value: '25+', label: 'Core Technologies' },
  { value: 'MBA', label: 'Oakland University' },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#00e5ff] text-sm font-medium tracking-widest uppercase mb-3">
            About
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold text-white mb-12">
            Rigorous AI evaluation,<br />
            <span className="text-white/40">from healthcare to global retail.</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white/60 text-lg leading-relaxed"
          >
            {summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 hover:border-[#00e5ff]/20 transition-colors duration-300"
              >
                <div className="font-[family-name:var(--font-display)] text-3xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-white/40">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="mt-12 space-y-4">
          {education.map((item, i) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="glass rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-[#00e5ff]/10 flex items-center justify-center shrink-0">
                <span className="text-[#00e5ff] font-bold text-sm">🎓</span>
              </div>
              <div>
                <p className="text-white font-medium">{item.degree}</p>
                <p className="text-white/40 text-sm">
                  {item.school} · {item.location} · {item.year}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
