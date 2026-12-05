import en from '../../../content/en.json'
import kk from '../../../content/kk.json'
import ru from '../../../content/ru.json'
import nl from '../../../content/nl.json'
import type { Locale, Seed } from '../types/portfolio'

export const seeds: Record<Locale, Seed> = {en, kk, ru, nl}

export function safeUrl(value?: string | null, email = false): string | null {
  if (!value) return null
  if (email && value.startsWith("mailto:")) value = value.slice(7)
  if (email && /^[^\s@<>?]+@[^\s@<>?]+\.[^\s@<>?]+$/.test(value)) return 'mailto:' + value
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null
  } catch { return null }
}

export function mediaUrl(path?: string | null): string | null {
  if (path && /^\/images\/[\w/-]+\.(?:avif|webp|png|jpe?g)$/i.test(path)) return path
  return safeUrl(path)
}

export function portfolio(locale: Locale, supplied?: Seed) {
  const seed = supplied ?? seeds[locale]
  const publicRecords = seed.records.filter(r => r.privacy === 'Public' && ['draft_review', 'published'].includes(r.status))
  return {
    seed,
    text: (id: string) => publicRecords.find(r => r.id === id)?.text ?? '',
    records: (section: string) => publicRecords.filter(r => r.section === section && r.text),
    skills: publicRecords.filter(r => r.section === 'skills' && ['owner_reported_learning', 'verified_practice'].includes(r.evidence_level ?? '')),
    projects: seed.projects.filter(p => p.status === 'published' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug)),
    socials: [
      ...publicRecords.filter(r => r.section === 'contact' && r.value).map(r => ({label: r.text ?? '', url: safeUrl(r.value, r.channel === 'email')})),
      ...seed.additional_social_links.map(l => ({label: l.label, url: safeUrl(l.url)})),
    ].filter((s): s is {label: string; url: string} => Boolean(s.label && s.url)),
  }
}
