import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { LANGS, content, saveLang } from '../i18n.js'
import EmailLink from './EmailLink.jsx'

const SHEETS = ['education', 'achievements', 'projects', 'learning', 'interests', 'contact']
const REVEAL = [
  '#main .bp-parts li',
  '#main .bp-block',
  '#main .bp-layer',
  '#main .bp-courses li',
  '#main .bp-rev li',
  '#main .bp-legend li',
  '#main .bp-notes li',
  '#main .bp-stamp',
  '#main .bp-rise',
].join(', ')

export default function Layout({ lang }) {
  const c = content[lang]
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)

  const segment = location.pathname.split('/')[2]
  const sheet = SHEETS.includes(segment) ? segment : 'home'

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    function onKey(e) {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  // Reveal on scroll: elements below the first screen wait until they come into view.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const late = Array.from(document.querySelectorAll(REVEAL)).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    )
    if (late.length === 0) return undefined
    late.forEach((el) => el.classList.add('bp-wait'))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const el = entry.target
          el.style.setProperty('--i', '0')
          el.classList.remove('bp-wait')
          observer.unobserve(el)
        })
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    late.forEach((el) => observer.observe(el))
    // Safety net: never leave content hidden if the observer does not fire.
    const timer = window.setTimeout(() => {
      late.forEach((el) => el.classList.remove('bp-wait'))
    }, 10000)
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [location.pathname])

  function langHref(target) {
    const rest = location.pathname.split('/').slice(2).filter(Boolean).join('/')
    return `/${target}${rest ? `/${rest}` : ''}`
  }

  const navItems = [
    { key: 'home', to: `/${lang}`, label: c.nav.home },
    { key: 'education', to: `/${lang}/education`, label: c.nav.education },
    { key: 'achievements', to: `/${lang}/achievements`, label: c.nav.achievements },
    { key: 'projects', to: `/${lang}/projects`, label: c.nav.projects },
    { key: 'learning', to: `/${lang}/learning`, label: c.nav.learning },
    { key: 'interests', to: `/${lang}/interests`, label: c.nav.interests },
    { key: 'contact', to: `/${lang}/contact`, label: c.nav.contact },
  ]
  const sheetNumber = navItems.findIndex((item) => item.key === sheet) + 1

  return (
    <div data-sheet={sheet}>
      <div className="site bp-frame">
        <a className="skip-link" href="#main">{c.skipToContent}</a>
        <header className="site-header">
          <div className="site-header-inner">
            <Link to={`/${lang}`} className="site-name">{c.siteName}</Link>
            <button
              type="button"
              className="menu-button"
              aria-expanded={menuOpen}
              aria-controls="site-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? c.menuClose : c.menuOpen}
            </button>
            <nav id="site-nav" className={menuOpen ? 'site-nav open' : 'site-nav'} aria-label={c.labels.main}>
              <ul className="nav-list">
                {navItems.map((item) => (
                  <li key={item.key}>
                    <NavLink
                      to={item.to}
                      end={item.key === 'home'}
                      className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
            <nav className="lang-switcher" aria-label={c.labels.language}>
              {LANGS.map((l, index) => (
                <span key={l} className="lang-item">
                  {index > 0 && <span className="lang-sep" aria-hidden="true">|</span>}
                  <Link
                    to={langHref(l)}
                    className="lang-link"
                    lang={l}
                    hrefLang={l}
                    title={c.langs[l]}
                    aria-current={l === lang ? 'true' : undefined}
                    onClick={() => saveLang(l)}
                  >
                    {l.toUpperCase()}
                  </Link>
                </span>
              ))}
            </nav>
          </div>
        </header>
        <main id="main" className="site-main">
          <Outlet />
        </main>
        <footer className="site-footer">
          <div className="site-footer-inner">
            <div>
              <ul className="footer-links">
                <li><EmailLink lang={lang} /></li>
                <li><a href={c.contact.telegramUrl} target="_blank" rel="noopener noreferrer">Telegram</a></li>
                <li><a href={c.contact.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><a href={c.contact.gitlabUrl} target="_blank" rel="noopener noreferrer">GitLab</a></li>
                <li><a href={c.contact.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><Link to={`/${lang}/contact`}>{c.footer.privacy}</Link></li>
              </ul>
              <p className="footer-copyright">{c.footer.copyright}</p>
            </div>
            <dl className="bp-titleblock">
              <div><dt>{c.titleBlock.drawnBy}</dt><dd>{c.siteName}</dd></div>
              <div><dt>{c.titleBlock.sheet}</dt><dd>{c.nav[sheet]} ({sheetNumber}/{navItems.length})</dd></div>
              <div><dt>{c.titleBlock.language}</dt><dd>{c.langs[lang]}</dd></div>
              <div><dt>{c.titleBlock.revision}</dt><dd>{c.titleBlock.revisionValue}</dd></div>
              <div><dt>{c.titleBlock.status}</dt><dd className="bp-status">{c.titleBlock.statusValue}</dd></div>
            </dl>
          </div>
        </footer>
      </div>
    </div>
  )
}