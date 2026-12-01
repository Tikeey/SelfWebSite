import { content } from '../i18n.js'

export default function Interests({ lang }) {
  const t = content[lang].interests
  // Revisions are shown in time order: the near-term plan first (Rev A), the master's later (Rev B).
  const plans = [...t.plans].reverse()
  return (
    <section>
      <h1>{t.heading}</h1>
      <div className="bp-cols">
        <div>
          <h2>{t.plansHeading}</h2>
          <ol className="bp-rev">
            {plans.map((plan, i) => (
              <li key={i} style={{ '--i': i }}>{plan}</li>
            ))}
          </ol>
        </div>
        <div>
          <h2>{t.hobbiesHeading}</h2>
          <ul className="bp-legend">
            {t.hobbies.map((hobby, i) => (
              <li key={i} style={{ '--i': i }}>{hobby}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}