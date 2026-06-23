import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="noise relative min-h-screen">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <div className="glow-line mx-auto max-w-6xl opacity-50" />
        <About />
        <div className="glow-line mx-auto max-w-6xl opacity-30" />
        <Experience />
        <div className="glow-line mx-auto max-w-6xl opacity-30" />
        <Skills />
        <div className="glow-line mx-auto max-w-6xl opacity-30" />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
