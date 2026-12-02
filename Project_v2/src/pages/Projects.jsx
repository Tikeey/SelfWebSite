import { content } from '../i18n.js'

export default function Projects({ lang }) {
  const p = content[lang].projects
  return (
    <section>
      <h1>{p.heading}</h1>
      <div className="bp-blocks">
        {p.items.map((item, i) => (
          <article key={i} className="bp-block" style={{ '--i': i }}>
            {item.period && <p className="bp-period">{item.period}</p>}
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}