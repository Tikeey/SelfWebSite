import { content } from '../i18n.js'

const FIRST_PART = 'kimtimur'
const SECOND_PART = '1999'
const DOMAIN_PART = '@gmail.com'

export default function EmailLink({ lang }) {
  const email = `${FIRST_PART}${SECOND_PART}${DOMAIN_PART}`
  return (
    <a href={`mailto:${email}`}>{content[lang].contact.emailLabel}</a>
  )
}
