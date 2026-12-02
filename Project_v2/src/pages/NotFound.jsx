import { Link } from 'react-router-dom'
import { LANGS, content, isLang } from '../i18n.js'

// Used inside a language layout (which already provides <main>) and at the site root
// (where App.jsx wraps it in <main>), so this component must not render <main> itself.
export default function NotFound({ lang }) {
  const current = isLang(lang) ? lang : 'en'
  const c = content[current]
  return (
    <div className="not-found">
      <h1>{c.notFound.heading}</h1>
      <p>{c.notFound.text}</p>
      <ul className="chooser-list">
        {LANGS.map((l) => (
          <li key={l}>
            <Link className="chooser-link" to={`/${l}`}>{c.langs[l]}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}