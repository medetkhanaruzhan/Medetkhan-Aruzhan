import {usePortfolio} from '../hooks/usePortfolio'

function SocialIcon({url}: {url: string}) {
  const host = new URL(url).hostname
  if (host.endsWith('linkedin.com')) return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3v12h-3V9Zm6 0h3v1.6c.7-1.1 1.8-1.9 3.6-1.9 3 0 4.4 1.8 4.4 5.2V21h-3v-6.7c0-1.9-.7-2.9-2.2-2.9-1.7 0-2.8 1.1-2.8 3.3V21h-3V9Z"/></svg>
  if (host.endsWith('instagram.com')) return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>
  if (host.endsWith('github.com')) return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.59c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M14 3h7v7M21 3 10 14M10 3H3v18h18v-7"/></svg>
}

export function SocialLinks({labels = false}: {labels?: boolean}) {
  const {socials} = usePortfolio()
  if (!socials.length) return null
  return <ul className={'social-links'+(labels ? ' social-links--labels' : '')}>
    {socials.map(link => <li key={link.url}><a href={link.url} aria-label={link.label} rel="me" title={link.label}><SocialIcon url={link.url}/>{labels && <span>{link.label}</span>}</a></li>)}
  </ul>
}
