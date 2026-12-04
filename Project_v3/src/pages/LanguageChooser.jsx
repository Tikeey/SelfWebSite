import { Link, Navigate } from 'react-router-dom'
import { LANGS, content, getSavedLang, saveLang } from '../i18n.js'

export default function LanguageChooser() {
  const saved = getSavedLang()
  if (saved) {
    return <Navigate to={`/${saved}`} replace />
  }

  return (
    <main id="main" className="site-main chooser-main">
      <h1>{content.en.langChooser.heading}</h1>
      <p className="chooser-sub">{content.en.langChooser.subheading}</p>
      <p className="chooser-label">{content.en.langChooser.choose}</p>
      <ul className="chooser-list">
        {LANGS.map((l) => (
          <li key={l}>
            <Link className="chooser-link" to={`/${l}`} lang={l} hrefLang={l} onClick={() => saveLang(l)}>
              {content.en.langs[l]}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
