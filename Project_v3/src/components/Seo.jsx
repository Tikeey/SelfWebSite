import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { LANGS, content, isLang } from '../i18n.js'

function setDescription(description) {
  let el = document.head.querySelector('meta[name="description"]')
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('name', 'description')
    document.head.appendChild(el)
  }
  el.setAttribute('content', description)
}

function setAlternate(hreflang, href) {
  let el = document.head.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'alternate')
    el.setAttribute('hreflang', hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export default function Seo({ lang, titleKey }) {
  const location = useLocation()

  useEffect(() => {
    if (!isLang(lang)) return
    const c = content[lang]
    document.documentElement.lang = lang
    document.title = `${c.titles[titleKey]} - Timur Kim`
    setDescription(c.descriptions[titleKey])

    const origin = window.location.origin
    const rest = location.pathname.split('/').slice(2).filter(Boolean).join('/')
    for (const l of LANGS) {
      setAlternate(l, `${origin}/${l}${rest ? `/${rest}` : ''}`)
    }
    setAlternate('x-default', `${origin}/`)
  }, [lang, titleKey, location.pathname])

  return null
}
