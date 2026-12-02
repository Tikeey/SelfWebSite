import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// jsdom does not implement scrollTo; the app calls it on every route change.
window.scrollTo = () => {}

afterEach(() => {
  cleanup()
})
