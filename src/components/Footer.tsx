import { personal } from '../data/resume'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 py-8 px-6">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-white/25 text-sm">
          © {year} {personal.name}. All rights reserved.
        </p>
        <p className="text-white/20 text-xs">
          Built with React · TypeScript · Tailwind CSS
        </p>
      </div>
    </footer>
  )
}
