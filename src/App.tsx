import './App.css'
import type { ComponentType } from 'react'
import LocaleProvider from './i18n/LocaleProvider'
import RouterProvider from './router/RouterProvider'
import { useRouter } from './router/RouterContext'
import type { SectionId } from './content/portfolio'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import Header from './components/Header'
import HomeSection from './components/HomeSection'
import ProjectsSection from './components/ProjectsSection'

const pages: Record<SectionId, ComponentType> = {
  home: HomeSection,
  about: AboutSection,
  projects: ProjectsSection,
  contact: ContactSection,
}

const CurrentPage = () => {
  const { section } = useRouter()
  const Page = pages[section]

  return <Page />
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
