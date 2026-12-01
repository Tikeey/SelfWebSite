import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { isLang } from './i18n.js'
import Seo from './components/Seo.jsx'
import Layout from './components/Layout.jsx'
import LanguageChooser from './pages/LanguageChooser.jsx'
import NotFound from './pages/NotFound.jsx'
import Home from './pages/Home.jsx'
import Education from './pages/Education.jsx'
import Achievements from './pages/Achievements.jsx'
import Projects from './pages/Projects.jsx'
import Learning from './pages/Learning.jsx'
import Interests from './pages/Interests.jsx'
import Contact from './pages/Contact.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

// Blueprint sheet around pages that live outside the language layout (chooser, root Not Found).
function Sheet({ children }) {
  return (
    <div data-sheet="home">
      <div className="site bp-frame">{children}</div>
    </div>
  )
}

function LangPage({ lang, page, titleKey }) {
  const Page = page
  return (
    <>
      <Seo lang={lang} titleKey={titleKey} />
      <Page lang={lang} />
    </>
  )
}

function LangRoutes({ lang }) {
  return (
    <Routes>
      <Route element={<Layout lang={lang} />}>
        <Route index element={<LangPage lang={lang} page={Home} titleKey="home" />} />
        <Route path="education" element={<LangPage lang={lang} page={Education} titleKey="education" />} />
        <Route path="achievements" element={<LangPage lang={lang} page={Achievements} titleKey="achievements" />} />
        <Route path="projects" element={<LangPage lang={lang} page={Projects} titleKey="projects" />} />
        <Route path="learning" element={<LangPage lang={lang} page={Learning} titleKey="learning" />} />
        <Route path="interests" element={<LangPage lang={lang} page={Interests} titleKey="interests" />} />
        <Route path="contact" element={<LangPage lang={lang} page={Contact} titleKey="contact" />} />
        <Route path="*" element={<LangPage lang={lang} page={NotFound} titleKey="notFound" />} />
      </Route>
    </Routes>
  )
}

function LangGate() {
  const location = useLocation()
  const segments = location.pathname.split('/').filter(Boolean)
  const first = segments[0]
  if (!isLang(first)) {
    return (
      <Sheet>
        <Routes>
          <Route path="/" element={<LanguageChooser />} />
          <Route path="*" element={<main className="site-main"><NotFound /></main>} />
        </Routes>
      </Sheet>
    )
  }
  return (
    <Routes>
      <Route path="/:lang/*" element={<LangRoutes lang={first} key={first} />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <LangGate />
    </BrowserRouter>
  )
}