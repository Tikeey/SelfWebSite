import { describe, it, expect } from 'vitest'
import { content, LANGS } from '../i18n.js'

// Collects every key path (and array length) so two languages can be compared.
function shape(value, path = '') {
  if (Array.isArray(value)) {
    return [`${path}[len=${value.length}]`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))]
  }
  if (value && typeof value === 'object') {
    return Object.keys(value).sort().flatMap((k) => shape(value[k], path ? `${path}.${k}` : k))
  }
  return [path]
}

// Collects every string with its path.
function strings(value, path = '', out = []) {
  if (Array.isArray(value)) value.forEach((v, i) => strings(v, `${path}[${i}]`, out))
  else if (value && typeof value === 'object') Object.keys(value).forEach((k) => strings(value[k], path ? `${path}.${k}` : k, out))
  else if (typeof value === 'string') out.push([path, value])
  return out
}

describe('Content files (FR-02, NFR-07, NFR-08, AC-04)', () => {
  it('TC-01 kk and ru have exactly the same keys as en', () => {
    const base = shape(content.en)
    for (const lang of LANGS.filter((l) => l !== 'en')) {
      expect(shape(content[lang]), lang).toEqual(base)
    }
  })

  it('TC-02 paths, URLs, handles and language names are identical in all languages', () => {
    const fixed = (path) => /^paths\.|Url$|\.verify$|telegramHandle|^langs\./.test(path)
    const en = Object.fromEntries(strings(content.en).filter(([p]) => fixed(p)))
    for (const lang of LANGS) {
      const other = Object.fromEntries(strings(content[lang]).filter(([p]) => fixed(p)))
      expect(other, lang).toEqual(en)
    }
  })

  it('TC-03 no empty text and no placeholders in any language', () => {
    const allowedEmpty = ['paths.home', 'projects.items[2].period']
    for (const lang of LANGS) {
      for (const [path, text] of strings(content[lang])) {
        if (text === '') expect(allowedEmpty, `${lang}:${path}`).toContain(path)
        expect(text, `${lang}:${path}`).not.toMatch(/todo|lorem|fixme/i)
      }
    }
  })

  it('TC-04 project stacks match the confirmed list (AC-06)', () => {
    const [sensor, road, web] = content.en.projects.items
    expect(sensor.text).toContain('ESP32')
    expect(sensor.text).not.toMatch(/PyTorch/)
    expect(road.text).toMatch(/Python/)
    expect(road.text).toMatch(/PyTorch/)
    expect(web.text).toMatch(/Django/)
    expect(web.text).toMatch(/Angular/)
  })

  it('TC-05 exactly six awards in every language (AC-07)', () => {
    for (const lang of LANGS) expect(content[lang].achievements.items, lang).toHaveLength(6)
  })

  it('TC-06 no private data in the text: phone numbers, registry numbers, e-mail literal (AC-08, AC-12, NFR-04)', () => {
    for (const lang of LANGS) {
      for (const [path, text] of strings(content[lang])) {
        const withoutUrls = text.replace(/https?:\/\/\S+/g, '')
        expect(withoutUrls, `${lang}:${path}`).not.toMatch(/\+?\d[\d\s().-]{8,}\d/)
        expect(text, `${lang}:${path}`).not.toMatch(/RGJK|RGZhK|Тіркеу/i)
        expect(text, `${lang}:${path}`).not.toMatch(/@gmail|kimtimur/i)
      }
    }
  })

  it('TC-07 no names of co-authors or teammates in the text (AC-12)', () => {
    for (const lang of LANGS) {
      for (const [path, text] of strings(content[lang])) {
        expect(text, `${lang}:${path}`).not.toMatch(/Yerdos|Yerentalov|Ерентал|Ердос/i)
      }
    }
  })

  it('TC-08 certificates are described as attendance, never as certification (README rule 4)', () => {
    for (const lang of LANGS) {
      const courses = content[lang].learning.courses
      expect(courses, lang).toHaveLength(2)
      for (const [path, text] of strings(content[lang].learning)) {
        expect(text, `${lang}:${path}`).not.toMatch(/certified|сертифицированн/i)
      }
    }
  })

  it('TC-09 title block texts exist in every language (Layout needs them)', () => {
    for (const lang of LANGS) {
      const block = content[lang].titleBlock
      expect(block, lang).toBeTruthy()
      for (const key of ['drawnBy', 'sheet', 'language', 'revision', 'revisionValue', 'status', 'statusValue']) {
        expect(block[key], `${lang}:${key}`).toBeTruthy()
      }
    }
  })
})
