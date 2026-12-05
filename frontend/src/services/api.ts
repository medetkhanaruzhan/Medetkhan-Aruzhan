import type { ContactInput, ContactReceipt, Locale, Project, ReadContract } from '../types/portfolio'

function getBase(value?: string) {
  if (!value?.trim()) return ''
  try {
    const url = new URL(value.trim())
    const localHttp = import.meta.env.DEV && url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname)
    if ((!localHttp && url.protocol !== 'https:') || url.username || url.password || url.search || url.hash) return null
    return url.href.replace(/\/+$/, '')
  } catch { return null }
}

const base = getBase(import.meta.env.VITE_API_BASE_URL)
export const contactAvailable = base !== null

async function request<T>(endpoint: string, locale: Locale, options?: RequestInit): Promise<T> {
  if (base === null) throw new Error('API unavailable')
  const response = await fetch(base + '/api/v1/' + endpoint + '?locale=' + locale, {
    ...options, credentials: 'omit', redirect: 'error', signal: options?.signal ?? AbortSignal.timeout(15000),
    headers: {Accept: 'application/json', ...options?.headers},
  })
  if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('API error')
  }
  return await response.json() as T
}

export const api = {
  read<K extends keyof ReadContract>(resource: K, locale: Locale, signal?: AbortSignal) {
    return request<ReadContract[K]>(resource, locale, {signal})
  },
  project(slug: string, locale: Locale, signal?: AbortSignal) {
    return request<Project>('projects/' + encodeURIComponent(slug), locale, {signal})
  },
  async contact(input: ContactInput, locale: Locale) {
    const handshake = await request<{token: string; minDelayMs?: number}>('contact-token', locale, {cache: 'no-store'})
    if (typeof handshake?.token !== 'string' || !handshake.token) throw new Error('Invalid form token')
    await new Promise(resolve => setTimeout(resolve, Math.min(handshake.minDelayMs ?? 3000, 10000)))
    const receipt = await request<ContactReceipt>('contact', locale, {
      method: 'POST', headers: {'Content-Type': 'application/json', 'X-Contact-Token': handshake.token},
      body: JSON.stringify(input),
    })
    if (receipt?.status !== 'accepted' || typeof receipt.receiptId !== 'string' || !receipt.receiptId) throw new Error('Invalid receipt')
    return receipt
  },
}
