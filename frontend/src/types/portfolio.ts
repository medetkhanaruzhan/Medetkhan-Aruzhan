export const locales = ['en', 'kk', 'ru', 'nl'] as const
export type Locale = typeof locales[number]
export const isLocale = (value?: string): value is Locale => locales.some(locale => locale === value)

export interface Media {
  source: string
  alt: string
  caption?: string
  width?: number
  height?: number
}

export interface Project {
  slug: string
  title: string
  short_description: string
  detailed_description: string
  technologies: string[]
  category: string
  github_url?: string | null
  live_demo_url?: string | null
  cover_image?: Media | null
  gallery?: Media[]
  personal_contribution?: string | null
  development_status?: string | null
  status: 'published' | 'draft'
}

export interface ContentRecord {
  id: string
  section: string
  source: string
  privacy: string
  status: string
  text: string | null
  title?: string
  media?: Media[]
  semester?: number | null
  completion_status?: string | null
  category?: string
  evidence_level?: string
  channel?: string
  value?: string | null
}

export interface SocialLink { label: string; url: string }
export interface Seed {
  professional_title?: string
  section_labels: Record<string, string>
  skill_category_labels: Record<string, string>
  records: ContentRecord[]
  projects: Project[]
  profile_photo: { source: string | null; alt: string | null; width?: number; height?: number }
  additional_social_links: SocialLink[]
}
export interface Profile { name: string; introduction: string; biography: string; portrait: Media | null }
export interface ContactInput { name: string; email: string; subject: string; message: string }
export interface ContactReceipt { status: 'accepted'; receiptId: string }

export interface ReadContract {
  profile: Profile
  education: ContentRecord[]
  subjects: ContentRecord[]
  projects: Project[]
  skills: ContentRecord[]
  activities: ContentRecord[]
  achievements: ContentRecord[]
  'social-links': SocialLink[]
}
