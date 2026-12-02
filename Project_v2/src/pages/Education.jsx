import { content } from '../i18n.js'

export default function Education({ lang }) {
  const e = content[lang].education
  return (
    <section>
      <h1>{e.heading}</h1>
      <div className="bp-plan">
        <svg className="bp-north" viewBox="0 0 36 48" aria-hidden="true" focusable="false">
          <path d="M18 2 L31 38 L18 30 L5 38 Z" />
          <text x="18" y="47" textAnchor="middle">N</text>
        </svg>
        <article className="bp-building bp-building--past">
          <p className="bp-tag">{e.lyceumNote}</p>
          <h2>{e.lyceum}</h2>
          <p>{e.lyceumCity}</p>
        </article>
        <div className="bp-route" aria-hidden="true" />
        <article className="bp-building bp-building--now">
          <h2>{e.university}</h2>
          <ul className="bp-spec">
            <li>{e.universityCity}</li>
            <li>{e.universitySchool}</li>
            <li>{e.universityMajor}</li>
            <li>{e.universityYear}</li>
          </ul>
        </article>
      </div>
    </section>
  )
}