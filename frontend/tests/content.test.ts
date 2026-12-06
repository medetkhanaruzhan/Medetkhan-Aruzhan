import { describe, expect, it } from 'vitest'
import { portfolio, safeUrl } from '../src/services/content'
import { validateContact } from '../src/services/validation'

describe('publication and contact boundaries', () => {
  it('excludes inferred skills and unknown social links in all locales', () => {
    for (const locale of ['en','kk','ru','nl'] as const) {
      const data = portfolio(locale)
      expect(data.skills).toHaveLength(15)
      expect(data.skills[0].id).toBe('SKILL-01')
      expect(data.socials.map(link => link.url)).toEqual([
        'https://www.linkedin.com/in/aruzhan-medetkhan-14b904342/',
        'https://www.instagram.com/aryyme/',
      ])
      expect(data.skills.every(skill => skill.evidence_level !== 'suggested')).toBe(true)
      expect(data.projects).toEqual([])
      expect(data.records('courses')).toHaveLength(29)
    }
  })
  it('rejects executable and credential-bearing URLs', () => {
    expect(safeUrl('javascript:alert(1)')).toBeNull()
    expect(safeUrl('https://user:pass@example.com')).toBeNull()
    expect(safeUrl('https://example.com')).toBe('https://example.com/')
  })
  it('validates meaningful contact limits with Unicode', () => {
    expect(validateContact({name:'Әлия',email:'a@example.com',subject:'Question',message:'A valid message.'})).toEqual({})
    expect(validateContact({name:'',email:'invalid',subject:'',message:'short'})).toEqual({name:'required',email:'invalidEmail',subject:'required',message:'length'})
  })
})
