import { Link } from 'react-router-dom'
import { content } from '../i18n.js'

export default function Home({ lang }) {
  const c = content[lang]
  return (
    <section className="bp-home">
      <div className="bp-mark" aria-hidden="true" />
      <h1>{c.home.heading}</h1>
      <div className="bp-dim" aria-hidden="true">
        <span>KBTU, {c.education.universityCity}</span>
      </div>
      <p className="lead bp-rise" style={{ '--i': 4 }}>{c.home.text}</p>
      <Link className="button bp-rise" style={{ '--i': 6 }} to={`/${lang}/contact`}>
        {c.home.contactButton}
      </Link>
    </section>
  )
}