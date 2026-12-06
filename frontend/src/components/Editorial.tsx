import { useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { usePortfolio } from '../hooks/usePortfolio'
import { mediaUrl, safeUrl } from '../services/content'
import type { Media, Project } from '../types/portfolio'
import { projectCategory } from '../locales/projectCategories'

export function Action({to, children, quiet = false}: {to: string; children: ReactNode; quiet?: boolean}) {
  return <Link className={'action' + (quiet ? ' action--quiet' : '')} to={to}>{children}</Link>
}
export function PageHeading({kicker, title, children}: {kicker?: string; title: string; children?: ReactNode}) {
  return <header className="page-heading shell">
    {kicker && <p className="eyebrow">{kicker}</p>}
    <h1>{title}</h1>
    {children && <div className="page-lead">{children}</div>}
  </header>
}
export function Empty({children}: {children: ReactNode}) {
  return <div className="empty"><p>{children}</p></div>
}
export function Portrait({className = ''}: {className?: string}) {
  const {seed} = usePortfolio()
  const person = seed.profile_photo
  const source = person.alt?.trim() ? mediaUrl(person.source) : null
  return <figure className={'portrait ' + className}>
    <img className="portrait-image" src={source ?? '/images/olive-study.jpg'} alt={source ? person.alt ?? '' : ''} width="900" height="1152" />
  </figure>
}
export function Tags({tags}: {tags: string[]}) {
  return tags.length > 0 && <ul className="tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
}
export function ProjectCard({project}: {project: Project}) {
  const {copy, url, locale} = usePortfolio()
  const cover = mediaUrl(project.cover_image?.source)
  const repository = safeUrl(project.github_url)
  return <article className="project-card" data-category={project.category}>
    <Link to={url('projects/' + project.slug)} className="project-art-link" tabIndex={-1} aria-hidden="true">
      {cover ? <img src={cover} alt="" loading="lazy" /> : <div className="project-art"><div className="art-window"><i/><i/><i/><div className="art-content"><span/><span/><span/><span/></div></div></div>}
    </Link>
    <div className="project-card-copy">
      <p className="eyebrow">{projectCategory(project.category, locale)}</p>
      <h2><Link to={url('projects/' + project.slug)}>{project.title}</Link></h2>
      <p>{project.short_description}</p>
      <Tags tags={project.technologies} />
      <div className="project-card-links"><Link className="text-link" to={url('projects/' + project.slug)}>{copy.openProject}<span className="sr-only">: {project.title}</span></Link>
      {repository && <a className="text-link" href={repository}>GitHub<span className="sr-only">: {project.title}</span></a>}</div>
    </div>
  </article>
}

export function Gallery({items, fallback = false}: {items: Media[]; fallback?: boolean}) {
  const {copy} = usePortfolio()
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const [active, setActive] = useState<Media>()
  const images = items.flatMap(item => {
    const source = mediaUrl(item.source)
    return source && item.alt.trim() ? [{...item, source}] : []
  })
  if (!images.length) return fallback ? <figure className="gallery-placeholder">
    <div className="gallery-placeholder__image" aria-hidden="true" />
    <figcaption>{copy.galleryPending}</figcaption>
  </figure> : null
  return <div>
    <div className="gallery">{images.map(image => <button type="button" key={image.source} className="gallery-button" onClick={event => {
      trigger.current = event.currentTarget
      setActive(image)
      dialog.current?.showModal()
    }}><img src={image.source} alt={image.alt} loading="lazy" /></button>)}</div>
    <dialog className="lightbox" ref={dialog} aria-label={copy.gallery} onClose={() => trigger.current?.focus()}>
      <form method="dialog"><button className="action" type="submit">{copy.close}</button></form>
      {active && <figure><img src={active.source} alt={active.alt}/>{active.caption && <figcaption>{active.caption}</figcaption>}</figure>}
    </dialog>
  </div>
}
export function AchievementCard() {
  const {copy, text} = usePortfolio()
  const achievement = text('ACH-01')
  if (!achievement) return null
  return <article className="award">
    <div className="award-year" aria-hidden="true">2026</div>
    <div><p className="eyebrow">{copy.awards}</p><h2>{copy.award}</h2><p>{achievement}</p></div>
  </article>
}
