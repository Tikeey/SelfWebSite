import { content } from '../i18n.js'

// Only technologies already named in the confirmed content.
const TECH = ['Python', 'PyTorch', 'ESP32', 'Django', 'Angular', 'Linux', 'Terraform', 'Ansible', 'Nomad', 'HashiCorp', 'R']

export default function Learning({ lang }) {
  const l = content[lang].learning
  return (
    <section>
      <h1>{l.heading}</h1>
      <ul className="bp-tags" lang="en">
        {TECH.map((name, i) => (
          <li key={name} style={{ '--i': i }}>{name}</li>
        ))}
      </ul>
      <ul className="bp-layers">
        {l.items.map((item, i) => (
          <li key={i} className="bp-layer" style={{ '--i': i }}>
            <div>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <h2>{l.coursesHeading}</h2>
      <p className="bp-small">{l.coursesNote}</p>
      <ol className="bp-courses">
        {l.courses.map((course, i) => (
          <li key={i} style={{ '--i': i }}>
            <span lang="en">{course.title}</span>
            <span className="bp-period">{course.date}</span>
            <a href={course.verify} target="_blank" rel="noopener noreferrer">{course.verifyLabel}</a>
          </li>
        ))}
      </ol>
    </section>
  )
}