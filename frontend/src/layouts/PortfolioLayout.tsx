import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { usePortfolio } from '../hooks/usePortfolio'
import { remember, useTheme } from '../hooks/preferences'
import { languageNames } from '../locales/ui'
import { isLocale, locales } from '../types/portfolio'

const navigation = [
  ['about', 'about'], ['education', 'education'], ['projects', 'projects'], ['skills', 'skills'],
  ['university-life', 'activities'], ['achievements', 'achievements'], ['future-plans', 'future'], ['contact', 'contact'],
] as const

function Header() {
  const {copy, seed, url, locale, text} = usePortfolio()
  const {theme, toggle} = useTheme()
  const navigate = useNavigate()
  const location = useLocation()
  const menu = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const explore = useRef<HTMLDetailsElement>(null)
  const navLink = ([path, label]: typeof navigation[number]) =>
    <NavLink key={path} to={url(path)} onClick={() => {
      if (explore.current) explore.current.open = false
      menu.current?.close()
    }}>{seed.section_labels[label]}</NavLink>

  useEffect(() => {
    const query = matchMedia('(min-width: 1151px)')
    const close = (event: MediaQueryListEvent) => { if (event.matches) menu.current?.close() }
    query.addEventListener('change', close)
    return () => query.removeEventListener('change', close)
  }, [])
  useEffect(() => {
    const dropdown = explore.current
    const outside = (event: PointerEvent) => {
      if (dropdown?.open && !dropdown.contains(event.target as Node)) dropdown.open = false
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [])

  return <header className="site-header" id="top">
    <div className="shell header-inner">
      <Link className="brand" to={url()} aria-label={text('HOME-01')}>
        <img className="brand-emblem" src="/images/stitch-sun-emblem.png" alt="" width="38" height="38"/><span className="brand-name">{text('HOME-01')}</span>
      </Link>
      <nav aria-label={copy.collection} className="desktop-nav">
        <NavLink to={url()} end>{seed.section_labels.home}</NavLink>
        {navigation.slice(0, 4).map(navLink)}
        <details ref={explore} className="explore" onKeyDown={event => {
          if (event.key === 'Escape' && explore.current?.open) {
            explore.current.open = false
            explore.current.querySelector('summary')?.focus()
          }
        }}>
          <summary>{copy.explore}</summary>
          <div>{navigation.slice(4, 7).map(navLink)}</div>
        </details>
        {navLink(navigation[7])}
      </nav>
      <div className="header-controls">
        <label className="sr-only" htmlFor="site-language">{copy.language}</label>
        <select className="locale" id="site-language" value={locale} onChange={event => {
          const next = event.target.value
          if (!isLocale(next)) return
          remember('portfolio-language', next)
          const remainder = location.pathname.split('/').slice(2).join('/')
          navigate('/' + next + (remainder ? '/' + remainder : '') + location.search + location.hash)
        }}>{locales.map(code => <option key={code} value={code} lang={code}>{languageNames[code]}</option>)}</select>
        <button className="icon-control" type="button" aria-label={copy.dark} aria-pressed={theme === 'dark'} onClick={toggle}>
          <span aria-hidden="true">{theme === 'dark' ? '☼' : '☾'}</span>
        </button>
        <button ref={trigger} className="icon-control menu-toggle" type="button" aria-label={copy.menu} aria-haspopup="dialog" aria-controls="mobile-menu" onClick={() => menu.current?.showModal()}>
          <span aria-hidden="true" className="menu-lines" />
        </button>
      </div>
    </div>
    <dialog id="mobile-menu" className="mobile-menu" ref={menu} aria-label={copy.menu} onClose={() => {
      if (trigger.current?.checkVisibility()) trigger.current.focus()
    }} onClick={event => { if (event.target === event.currentTarget) menu.current?.close() }}>
      <div className="menu-panel">
        <div className="menu-head"><span className="eyebrow">{copy.menu}</span><button className="action action--quiet" onClick={() => menu.current?.close()}>{copy.close}</button></div>
        <nav aria-label={copy.collection}>
          <NavLink to={url()} end onClick={() => menu.current?.close()}>{seed.section_labels.home}</NavLink>
          {navigation.map(navLink)}
          <NavLink to={url('privacy')} onClick={() => menu.current?.close()}>{seed.section_labels.privacy}</NavLink>
        </nav>
      </div>
    </dialog>
  </header>
}

export function PortfolioLayout() {
  const {copy, locale, seed, socials, text, url, projects} = usePortfolio()
  const {pathname} = useLocation()
  const [, , route, slug] = pathname.split('/')
  const section = route === 'university-life' ? 'activities' : route === 'future-plans' ? 'future' : route ?? 'home'
  const pageTitle = slug && route === 'projects'
    ? projects.find(project => project.slug === slug)?.title ?? copy.notFound
    : seed.section_labels[section] ?? copy.notFound

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = pageTitle + ' · ' + text('HOME-01')
    document.querySelector('meta[name="description"]')?.setAttribute('content', text('HOME-02'))
  }, [locale, pageTitle, text])
  useEffect(() => { window.scrollTo({top: 0, behavior: 'instant'}) }, [pathname])

  return <>
    <a className="skip" href="#main">{copy.skip}</a>
    <Header />
    <main id="main" tabIndex={-1}><Outlet /></main>
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Link className="brand" to={url()}>{text('HOME-01')}</Link>
        <nav aria-label={copy.contact}>
          <Link to={url('contact')}>{seed.section_labels.contact}</Link>
          <Link to={url('privacy')}>{seed.section_labels.privacy}</Link>
          {socials.map(link => <a href={link.url} key={link.url}>{link.label}</a>)}
          <a href="#top">{copy.top}</a>
        </nav>
      </div>
    </footer>
  </>
}
