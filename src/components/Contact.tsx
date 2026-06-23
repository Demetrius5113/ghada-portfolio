import { motion } from 'framer-motion'
import { Mail, MapPin, Send } from 'lucide-react'
import { LinkedInIcon } from './LinkedInIcon'
import { personal } from '../data/resume'

const contactItems = [
  {
    icon: Mail,
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: LinkedInIcon,
    label: 'LinkedIn',
    value: 'ghada-rose-alizz',
    href: personal.linkedin,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: personal.location,
    href: null,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#00e5ff] text-sm font-medium tracking-widest uppercase mb-3">
            Contact
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold text-white mb-4">
            Let's build something
            <span className="gradient-text"> extraordinary</span>
          </h2>
          <p className="text-white/40 max-w-lg mx-auto">
            Open to AI engineering roles, model evaluation work, and technical
            collaborations across retail, finance, and healthcare.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12 max-w-3xl mx-auto">
          {contactItems.map((item, i) => {
            const Icon = item.icon
            const content = (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 hover:border-[#00e5ff]/20 transition-all duration-300 group h-full"
              >
                <div className="w-10 h-10 rounded-xl bg-[#00e5ff]/10 flex items-center justify-center mb-4 group-hover:bg-[#00e5ff]/20 transition-colors">
                  <Icon size={18} className="text-[#00e5ff]" />
                </div>
                <p className="text-white/35 text-xs uppercase tracking-wider mb-1">{item.label}</p>
                <p className="text-white/70 text-sm group-hover:text-[#00e5ff] transition-colors break-all">
                  {item.value}
                </p>
              </motion.div>
            )

            return item.href ? (
              <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href={`mailto:${personal.email}?subject=Hello%20Ghada`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#00e5ff] to-[#a855f7] text-[#06060b] font-semibold text-sm hover:opacity-90 transition-opacity hover:shadow-[0_0_40px_#00e5ff33]"
          >
            <Send size={16} />
            Send a message
          </a>
        </motion.div>
      </div>
    </section>
  )
}
