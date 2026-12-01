import { content } from '../i18n.js'

export default function Achievements({ lang }) {
  const a = content[lang].achievements
  return (
    <section>
      <h1>{a.heading}</h1>
      <ol className="bp-parts">
        {a.items.map((item, i) => (
          <li key={i} style={{ '--i': i }}>
            <span className="bp-date">{item.date}</span>
            <span className="bp-desc">{item.text}</span>
          </li>
        ))}
      </ol>
      <p className="note bp-rise" style={{ '--i': a.items.length }}>{a.sports}</p>
      <p className="bp-small bp-rise" style={{ '--i': a.items.length + 1 }}>{a.note}</p>
    </section>
  )
}