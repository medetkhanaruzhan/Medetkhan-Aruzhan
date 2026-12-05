import type { ContactInput } from '../types/portfolio'

export const contactFields = ['name', 'email', 'subject', 'message'] as const
export type ContactField = typeof contactFields[number]
export type ContactError = 'required' | 'invalidEmail' | 'length'
export type ContactErrors = Partial<Record<ContactField, ContactError>>
export const limits = {name: [1, 100], email: [3, 254], subject: [1, 120], message: [10, 2000]} as const

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {}
  for (const field of contactFields) {
    const value = input[field].trim()
    const size = [...value].length
    const [min, max] = limits[field]
    if (!size) errors[field] = 'required'
    else if (size < min || size > max) errors[field] = 'length'
    else if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) errors[field] = 'invalidEmail'
  }
  return errors
}
