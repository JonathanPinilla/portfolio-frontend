import './App.css'
import LocaleProvider from './i18n/LocaleProvider'
import RouterProvider from './router/RouterProvider'
import { useRouter } from './router/RouterContext'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import Header from './components/Header'
import HomeSection from './components/HomeSection'
import ProjectsSection from './components/ProjectsSection'

const CurrentPage = () => {
  const { section } = useRouter()

  switch (section) {
    case 'about':
      return <AboutSection />
    case 'projects':
      return <ProjectsSection />
    case 'contact':
      return <ContactSection />
    case 'home':
      return <HomeSection />
  }
}

function App() {
  return (
    <LocaleProvider>
      <RouterProvider>
        <div className="app-shell">
          <Header />
          <main>
            <CurrentPage />
          </main>
        </div>
      </RouterProvider>
    </LocaleProvider>
  )
}

export default App
