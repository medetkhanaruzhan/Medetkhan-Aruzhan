import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { PageHeading } from '../components/Editorial'
import { usePortfolio } from '../hooks/usePortfolio'
import { api, contactAvailable } from '../services/api'
import { contactFields, limits, validateContact } from '../services/validation'
import type { ContactErrors, ContactField } from '../services/validation'
import type { ContactInput } from '../types/portfolio'

type Phase = 'idle' | 'invalid' | 'checked' | 'loading' | 'success' | 'error'
const empty: ContactInput = {name:'', email:'', subject:'', message:''}

function ContactFieldControl({field, value, error, onChange}: {
  field: ContactField; value: string; error?: ContactErrors[ContactField]; onChange: (value: string) => void
}) {
  const {copy} = usePortfolio()
  const id = 'contact-' + field
  const [min,max] = limits[field]
  const message = error && copy[error].replace('{min}', String(min)).replace('{max}', String(max))
  const describedBy = [field === 'message' ? 'message-hint' : '', message ? id + '-error' : ''].filter(Boolean).join(' ')
  const props = {
    id, name: field, value, required: true, 'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy || undefined,
  }
  return <div className="form-field">
    <label htmlFor={id}>{copy[field]}</label>
    {field === 'message'
      ? <textarea {...props} rows={6} onChange={event => onChange(event.target.value)} />
      : <input {...props} type={field === 'email' ? 'email' : 'text'} autoComplete={field === 'email' ? 'email' : field === 'name' ? 'name' : undefined} onChange={event => onChange(event.target.value)} />}
    {field === 'message' && <p id="message-hint" className="field-hint">{copy.formHint}</p>}
    {message && <p id={id + '-error'} className="field-error">{message}</p>}
  </div>
}

export function ContactPage() {
  const {copy, locale, seed, socials, url} = usePortfolio()
  const [fields,setFields] = useState(empty)
  const [errors,setErrors] = useState<ContactErrors>({})
  const [phase,setPhase] = useState<Phase>('idle')
  const pending = useRef(false)
  const status = {idle:'', invalid:copy.fixErrors, checked:copy.checkPassed, loading:copy.sending, success:copy.success, error:copy.serverError}[phase]

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending.current) return
    const nextErrors = validateContact(fields)
    setErrors(nextErrors)
    const firstError = contactFields.find(field => nextErrors[field])
    if (firstError) {
      setPhase('invalid')
      document.getElementById('contact-' + firstError)?.focus()
      return
    }
    if (!contactAvailable) {
      setPhase('checked')
      return
    }
    pending.current = true
    setPhase('loading')
    try {
      await api.contact({
        name: fields.name.trim(), email: fields.email.trim(), subject: fields.subject.trim(), message: fields.message.trim(),
      }, locale)
      setFields(empty)
      setPhase('success')
    } catch { setPhase('error') }
    finally { pending.current = false }
  }
  return <>
    <PageHeading title={seed.section_labels.contact} kicker={copy.collection}>{copy.contactLead}</PageHeading>
    <section className="shell section contact-layout">
      <aside>
        {!contactAvailable && <p className="notice" id="form-availability">{copy.unavailable}</p>}
        <Link className="text-link" to={url('privacy')}>{seed.section_labels.privacy}</Link>
        {socials.length > 0 && <ul className="inline-links">{socials.map(link => <li key={link.url}><a href={link.url}>{link.label}</a></li>)}</ul>}
      </aside>
      <form noValidate onSubmit={submit} aria-describedby={contactAvailable ? undefined : 'form-availability'} aria-busy={phase === 'loading'}>
        <fieldset disabled={phase === 'loading'}>
          <legend className="sr-only">{seed.section_labels.contact}</legend>
          {contactFields.map(field => <ContactFieldControl key={field} field={field} value={fields[field]} error={errors[field]} onChange={value => {
            setFields(previous => ({...previous, [field]:value}))
            if (errors[field]) setErrors(previous => ({...previous, [field]:undefined}))
            if (phase === 'checked' || phase === 'success' || phase === 'error') setPhase('idle')
          }} />)}
          <button className="action" type="submit">{phase === 'loading' ? copy.sending : contactAvailable ? copy.send : copy.preview}</button>
        </fieldset>
        <p role="status" className={'contact-status' + (phase === 'invalid' || phase === 'error' ? ' field-error' : '')}>{status}</p>
      </form>
    </section>
  </>
}
