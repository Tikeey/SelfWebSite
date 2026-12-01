import { Link } from 'react-router-dom'
import { LANGS, content } from '../i18n.js'

export default function NotFound() {
  return (
    <main id="main" className="site-main">
      <h1>{content.en.notFound.heading}</h1>
      <p>{content.en.notFound.text}</p>
      <ul className="chooser-list">
        {LANGS.map((l) => (
          <li key={l}>
            <Link className="chooser-link" to={`/${l}`}>
              {content.en.langs[l]}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
