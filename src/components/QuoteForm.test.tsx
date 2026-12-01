import { readFileSync } from 'node:fs'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { QuoteForm } from './QuoteForm'
import { formatPKR } from './CostEstimator'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const renderForm = (estimate = '') =>
  render(<QuoteForm serviceId="new-home" onServiceChange={() => {}} estimate={estimate} />)

describe('quote form', () => {
  it('matches the static Netlify registration field for field', () => {
    const { container } = renderForm()
    const form = container.querySelector('form')!
    const registration = new DOMParser()
      .parseFromString(readFileSync('public/__forms.html', 'utf8'), 'text/html')
      .querySelector('form')!
    const names = (el: Element) =>
      [...new Set([...el.querySelectorAll('[name]')].map((f) => f.getAttribute('name')))].sort()
    expect(names(form)).toEqual(names(registration))
    expect(form.getAttribute('name')).toBe(registration.getAttribute('name'))
  })

  it('submits URL-encoded details and shows confirmation only when accepted', async () => {
    const fetch = vi.fn().mockResolvedValue(new Response('Accepted'))
    vi.stubGlobal('fetch', fetch)
    renderForm('Standard finish, 4,000 sq ft')
    const user = userEvent.setup()
    await user.selectOptions(screen.getByLabelText('Plot location'), 'Bahria Town')
    await user.type(screen.getByLabelText('Your name'), 'Ayesha Malik')
    await user.type(screen.getByLabelText('Phone / WhatsApp'), '0321 4567890')
    await user.click(screen.getByRole('button', { name: /Request my quote/ }))
    await screen.findByText(/Thank you, Ayesha/)
    const body = new URLSearchParams(fetch.mock.calls[0][1].body)
    expect(body.get('form-name')).toBe('project-quote')
    expect(body.get('service')).toBe('new-home')
    expect(body.get('location')).toBe('Bahria Town')
    expect(body.get('estimate')).toBe('Standard finish, 4,000 sq ft')
  })

  it('keeps details and shows an error when the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 500 })))
    renderForm()
    const user = userEvent.setup()
    await user.selectOptions(screen.getByLabelText('Plot location'), 'Lake City')
    await user.type(screen.getByLabelText('Your name'), 'Bilal Qureshi')
    await user.type(screen.getByLabelText('Phone / WhatsApp'), '0300 1112223')
    await user.click(screen.getByRole('button', { name: /Request my quote/ }))
    await screen.findByRole('alert')
    expect((screen.getByLabelText('Your name') as HTMLInputElement).value).toBe('Bilal Qureshi')
  })
})

describe('formatPKR', () => {
  it('uses crore above ten million and lakh below', () => {
    expect(formatPKR(28_400_000)).toBe('2.84 crore')
    expect(formatPKR(7_650_000)).toBe('76.5 lakh')
  })
})
