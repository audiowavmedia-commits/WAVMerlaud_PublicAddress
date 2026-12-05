import { describe, expect, it, vi } from 'vitest'
import type { ReactNode } from 'react'

vi.mock('./routes', async () => {
  const { default: SeoHead } = await import('./components/SeoHead')
  return {
    routes: [
      { path: '/', element: <><SeoHead path="/" /><main>Home</main></> },
      { path: '*', element: <main>Not found</main> },
    ],
  }
})

vi.mock('./lib/blog', () => ({ getPostBySlug: () => null, getBlogPosts: () => [] }))

vi.mock('./layouts/Website', () => ({
  default: ({ children }: { children: ReactNode }) => <>{children}</>,
}))

vi.mock('./layouts/parts/Header', () => ({ default: () => null }))
vi.mock('./layouts/parts/Footer', () => ({ default: () => null }))

import { render } from './entry-server'

describe('entry-server', () => {
  it('emits one canonical and one connected JSON-LD graph for a page', async () => {
    const result = await render('/', 'https://wavmerlaud.com')

    expect(result.status).toBe(200)
    expect(result.head.match(/rel="canonical"/g)).toHaveLength(1)
    expect(result.head).toContain('href="https://wavmerlaud.com/"')
    expect(result.head.match(/application\/ld\+json/g)).toHaveLength(1)
    expect(result.head).toContain('https://wavmerlaud.com/#organization')
    expect(result.head).toContain('"FAQPage"')
  })

  it('returns a real 404 status for unknown URLs', async () => {
    const result = await render('/no-such-page', 'https://wavmerlaud.com')

    expect(result.status).toBe(404)
  })
})
