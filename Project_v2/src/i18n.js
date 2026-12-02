import { en } from './content/en.js'
import { ru } from './content/ru.js'
import { kk } from './content/kk.js'

export const LANGS = ['kk', 'ru', 'en']

export const content = {
  kk,
  ru,
  en,
}

export function isLang(value) {
  return LANGS.includes(value)
}

export function getSavedLang() {
  try {
    const saved = window.localStorage.getItem('preferred-lang')
    return isLang(saved) ? saved : null
  } catch {
    return null
  }
}

export function saveLang(lang) {
  try {
    window.localStorage.setItem('preferred-lang', lang)
  } catch {
    // storage unavailable: the site works without persistence
  }
}
