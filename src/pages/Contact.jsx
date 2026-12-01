import { content } from '../i18n.js'
import EmailLink from '../components/EmailLink.jsx'

function shown(url) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

export default function Contact({ lang }) {
  const k = content[lang].contact
  const channels = [
    { label: k.telegramLabel, url: k.telegramUrl, text: k.telegramHandle },
    { label: k.githubLabel, url: k.githubUrl, text: shown(k.githubUrl) },
    { label: k.gitlabLabel, url: k.gitlabUrl, text: shown(k.gitlabUrl) },
    { label: k.linkedinLabel, url: k.linkedinUrl, text: shown(k.linkedinUrl) },
  ]
  return (
    <section>
      <h1>{k.heading}</h1>
      <ol className="bp-notes">
        <li style={{ '--i': 0 }}><EmailLink lang={lang} /></li>
        {channels.map((channel, i) => (
          <li key={channel.label} style={{ '--i': i + 1 }}>
            <a href={channel.url} target="_blank" rel="noopener noreferrer">{channel.label}</a>
            <span className="bp-addr">{channel.text}</span>
          </li>
        ))}
      </ol>
      <section className="bp-stamp" aria-labelledby="privacy-title">
        <h2 id="privacy-title">{k.privacyHeading}</h2>
        <p>{k.privacy}</p>
      </section>
    </section>
  )
}