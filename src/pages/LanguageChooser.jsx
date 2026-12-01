import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LANGS, content, getSavedLang } from '../i18n.js'

export default function LanguageChooser() {
  const navigate = useNavigate()

  useEffect(() => {
    const saved = getSavedLang()
    if (saved) {
      navigate(`/${saved}`, { replace: true })
    }
  }, [navigate])

  return (
    <main id="main" className="site-main chooser-main">
      <h1>{content.en.langChooser.heading}</h1>
      <p className="chooser-sub">{content.en.langChooser.subheading}</p>
      <p className="chooser-label">{content.en.langChooser.choose}</p>
      <ul className="chooser-list">
        {LANGS.map((l) => (
          <li key={l}>
            <a className="chooser-link" href={`/${l}`}>
              {content.en.langs[l]}
            </a>
          </li>
        ))}
      </ul>
    </main>
  )
}
