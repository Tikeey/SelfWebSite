import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, within, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App.jsx'
import EmailLink from '../components/EmailLink.jsx'
import { content, LANGS } from '../i18n.js'

const PAGE_KEYS = ['home', 'education', 'achievements', 'projects', 'learning', 'interests', 'contact']
const ALL_PAGES = LANGS.flatMap((lang) => PAGE_KEYS.map((key) => [lang, key]))
const TRANSLATED = ALL_PAGES.filter(([lang]) => lang !== 'en')

function pageUrl(lang, key) {
  const slug = content[lang].paths[key]
  return slug ? `/${lang}/${slug}` : `/${lang}`
}

function open(path) {
  window.history.pushState({}, '', path)
  return render(<App />)
}

beforeEach(() => {
  window.localStorage.clear()
})

describe('Pages and structure (FR-01 to FR-10, NFR-02, NFR-03)', () => {
  it.each(ALL_PAGES)('TC-10 [%s] %s page has one h1 with its own heading and a main landmark', (lang, key) => {
    open(pageUrl(lang, key))
    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent(content[lang][key].heading)
    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it.each(TRANSLATED)('TC-11 [%s] %s page shows no untranslated English heading (AC-04)', (lang, key) => {
    open(pageUrl(lang, key))
    const english = content.en[key].heading
    const local = content[lang][key].heading
    if (english !== local) {
      expect(screen.getByRole('main').textContent).not.toContain(english)
    }
  })

  it('TC-12 home page shows the contact button that links to the contact page (AC-01)', () => {
    open('/ru')
    expect(screen.getByRole('link', { name: content.ru.home.contactButton })).toHaveAttribute('href', '/ru/contact')
  })

  it('TC-13 contact page lists all channels with safe external links (AC-02, NFR-05)', () => {
    open('/en/contact')
    const k = content.en.contact
    const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'))
    for (const url of [k.telegramUrl, k.githubUrl, k.gitlabUrl, k.linkedinUrl]) {
      expect(hrefs).toContain(url)
    }
    expect(hrefs.some((h) => h && h.startsWith('mailto:'))).toBe(true)
    for (const a of document.querySelectorAll('a[target="_blank"]')) {
      expect(a.getAttribute('rel')).toMatch(/noopener/)
    }
  })

  it('TC-14 achievements page lists six awards and no images (AC-07, AC-08)', () => {
    const { container } = open('/en/achievements')
    expect(within(screen.getByRole('main')).getAllByRole('listitem')).toHaveLength(6)
    expect(container.querySelector('img')).toBeNull()
  })

  it('TC-15 projects page shows three project blocks (AC-05)', () => {
    open('/en/projects')
    expect(screen.getAllByRole('article')).toHaveLength(3)
  })
})

describe('Navigation and languages (FR-02, FR-10, AC-03)', () => {
  it.each(LANGS)('TC-16 [%s] main navigation has seven links with the right addresses', (lang) => {
    open(`/${lang}`)
    const nav = screen.getByRole('navigation', { name: content[lang].labels.main })
    const hrefs = within(nav).getAllByRole('link').map((a) => a.getAttribute('href'))
    expect(hrefs).toEqual(PAGE_KEYS.map((key) => pageUrl(lang, key)))
  })

  it('TC-17 the current page is marked in the navigation', () => {
    open('/en/achievements')
    const nav = screen.getByRole('navigation', { name: content.en.labels.main })
    expect(within(nav).getByRole('link', { name: content.en.nav.achievements })).toHaveAttribute('aria-current', 'page')
  })

  it('TC-18 switching language keeps the current page (AC-03)', async () => {
    const user = userEvent.setup()
    open('/ru/projects')
    const switcher = screen.getByRole('navigation', { name: content.ru.labels.language })
    await user.click(within(switcher).getByRole('link', { name: 'KK' }))
    await waitFor(() => expect(window.location.pathname).toBe('/kk/projects'))
    expect(await screen.findByRole('heading', { level: 1, name: content.kk.projects.heading })).toBeInTheDocument()
  })

  it('TC-19 language chooser links to the three languages', () => {
    open('/')
    for (const lang of LANGS) {
      expect(screen.getByRole('link', { name: content.en.langs[lang] })).toHaveAttribute('href', `/${lang}`)
    }
  })

  it('TC-20 unknown page inside a language keeps the layout with exactly one main region', () => {
    open('/ru/does-not-exist')
    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(document.querySelectorAll('#main')).toHaveLength(1)
    expect(screen.getByRole('navigation', { name: content.ru.labels.main })).toBeInTheDocument()
  })

  it('TC-27 unknown page is shown in the language of the address', () => {
    open('/ru/does-not-exist')
    expect(screen.getByRole('heading', { level: 1, name: content.ru.notFound.heading })).toBeInTheDocument()
  })

  it('TC-28 unknown address outside any language has one main region and links to all languages', () => {
    open('/does-not-exist')
    expect(screen.getAllByRole('main')).toHaveLength(1)
    for (const lang of LANGS) {
      expect(screen.getByRole('link', { name: content.en.langs[lang] })).toHaveAttribute('href', `/${lang}`)
    }
  })
})

describe('Metadata (FR-10, NFR-08)', () => {
  it('TC-21 lang, title, description and hreflang follow the route', async () => {
    open('/kk/education')
    await waitFor(() => expect(document.documentElement.lang).toBe('kk'))
    expect(document.title).toContain(content.kk.titles.education)
    expect(document.querySelector('meta[name="description"]').getAttribute('content')).toBe(content.kk.descriptions.education)
    expect(document.querySelectorAll('link[rel="alternate"][hreflang]')).toHaveLength(4)
    expect(document.querySelector('link[hreflang="x-default"]').getAttribute('href')).toMatch(/\/$/)
  })
})

describe('Accessibility (NFR-03, AC-10, AC-11)', () => {
  it('TC-22 the skip link is the first link and points to the main region', () => {
    open('/en')
    expect(screen.getAllByRole('link')[0]).toHaveAttribute('href', '#main')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main')
  })

  it('TC-23 the menu button toggles aria-expanded and closes with Escape', async () => {
    const user = userEvent.setup()
    open('/en')
    const button = screen.getByRole('button', { name: content.en.menuOpen })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    await user.keyboard('{Escape}')
    expect(button).toHaveAttribute('aria-expanded', 'false')
  })

  it('TC-24 every image has alt text (none expected)', () => {
    for (const [lang, key] of ALL_PAGES) {
      const { container, unmount } = open(pageUrl(lang, key))
      for (const img of container.querySelectorAll('img')) expect(img).toHaveAttribute('alt')
      unmount()
    }
  })
})

describe('Title block and e-mail (FR-09, AC-12)', () => {
  it('TC-25 title block shows the sheet number', () => {
    open('/ru/achievements')
    expect(screen.getByText(`${content.ru.nav.achievements} (3/7)`)).toBeInTheDocument()
  })

  it('TC-26 e-mail link is built at runtime and is a mailto link', () => {
    render(<EmailLink lang="en" />)
    expect(screen.getByRole('link').getAttribute('href')).toMatch(/^mailto:[^@\s]+@[^@\s]+\.[a-z]+$/)
  })

  it('TC-29 choosing a language on the chooser saves it (AC-03)', async () => {
    const user = userEvent.setup()
    open('/')
    await user.click(screen.getByRole('link', { name: content.en.langs.kk }))
    await waitFor(() => expect(window.location.pathname).toBe('/kk'))
    expect(window.localStorage.getItem('preferred-lang')).toBe('kk')
  })

  it('TC-30 a saved language is opened directly from the root address', async () => {
    window.localStorage.setItem('preferred-lang', 'ru')
    open('/')
    await waitFor(() => expect(window.location.pathname).toBe('/ru'))
    expect(await screen.findByRole('heading', { level: 1, name: content.ru.home.heading })).toBeInTheDocument()
  })

  it('TC-31 navigation labels are localized and language links carry language attributes (NFR-03)', () => {
    open('/kk')
    expect(screen.getByRole('navigation', { name: content.kk.labels.main })).toBeInTheDocument()
    const switcher = screen.getByRole('navigation', { name: content.kk.labels.language })
    for (const link of within(switcher).getAllByRole('link')) {
      expect(link).toHaveAttribute('lang')
      expect(link).toHaveAttribute('hreflang')
    }
  })
})
