import './App.css'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import Header from './components/Header'
import HomeSection from './components/HomeSection'
import ProjectsSection from './components/ProjectsSection'

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main>
        <HomeSection />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </main>
    </div>
  )
}

export default App
