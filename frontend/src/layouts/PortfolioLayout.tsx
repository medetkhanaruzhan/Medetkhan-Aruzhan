import { useEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { usePortfolio } from '../hooks/usePortfolio'
import { useTheme } from '../hooks/preferences'
import {LanguageSelector} from '../components/LanguageSelector'
import {SocialLinks} from '../components/SocialLinks'

const navigation = [
  ['about', 'about'], ['education', 'education'], ['projects', 'projects'], ['skills', 'skills'],
  ['university-life', 'activities'], ['contact', 'contact'],
] as const

function Header() {
  const {copy, seed, url, text} = usePortfolio()
  const {theme, toggle} = useTheme()
  const menu = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const navLink = ([path, label]: typeof navigation[number]) =>
    <NavLink key={path} to={url(path)} onClick={() => {
      menu.current?.close()
    }}>{seed.section_labels[label]}</NavLink>

  useEffect(() => {
    const query = matchMedia('(min-width: 1351px)')
    const close = (event: MediaQueryListEvent) => { if (event.matches) menu.current?.close() }
    query.addEventListener('change', close)
    return () => query.removeEventListener('change', close)
  }, [])

  return <header className="site-header" id="top">
    <div className="shell header-inner">
      <Link className="brand" to={url()} aria-label={text('HOME-01')}>
        <img className="brand-emblem" src="/images/stitch-sun-emblem.webp" alt="" width="38" height="38"/><span className="brand-name">{text('HOME-01')}</span>
      </Link>
      <nav aria-label={copy.collection} className="desktop-nav">
        <NavLink to={url()} end>{seed.section_labels.home}</NavLink>
        {navigation.map(navLink)}
      </nav>
      <div className="header-controls">
        <LanguageSelector/>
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
        <LanguageSelector onSelect={() => menu.current?.close()}/>
        <nav aria-label={copy.collection}>
          <NavLink to={url()} end onClick={() => menu.current?.close()}>{seed.section_labels.home}</NavLink>
          {navigation.map(navLink)}
        </nav>
      </div>
    </dialog>
  </header>
}

export function PortfolioLayout() {
  const {copy, locale, seed, text, url, projects, records} = usePortfolio()
  const {pathname} = useLocation()
  const [, , route, slug] = pathname.split('/')
  const section = route === 'university-life' ? 'activities' : route === 'future-plans' ? 'future' : route ?? 'home'
  const pageTitle = slug && route === 'projects'
    ? projects.find(project => project.slug === slug)?.title ?? copy.notFound
    : seed.section_labels[section] ?? copy.notFound

  const currentProject = route === 'projects' && slug ? projects.find(project => project.slug === slug) : undefined
  const description = currentProject?.short_description || ({
    home: text('HOME-02'), about: text('ABOUT-01'), education: text('EDU-01'),
    activities: text('ACT-01'), future: records('future')[0]?.text, privacy: text('PRIV-01'),
  }[section] || pageTitle + ' · ' + text('HOME-01'))
  const metadataDescription = description.replace(/\s+/g, ' ').slice(0, 250)

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = pageTitle + ' · ' + text('HOME-01')
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadataDescription)
    for (const [property, content] of Object.entries({'og:title': document.title, 'og:description': metadataDescription, 'og:type': 'website', 'og:locale': {en:'en_US',kk:'kk_KZ',ru:'ru_RU',nl:'nl_NL'}[locale]})) {
      let meta = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)
      if (!meta) { meta = document.createElement('meta'); meta.setAttribute('property', property); document.head.append(meta) }
      meta.content = content
    }
  }, [locale, pageTitle, text, metadataDescription])
  useEffect(() => { window.scrollTo({top: 0, behavior: 'instant'}) }, [pathname])

  return <div className="public-site">
    <a className="skip" href="#main">{copy.skip}</a>
    <Header />
    <main id="main" tabIndex={-1}><Outlet /></main>
    <footer className="site-footer">
      <div className="shell footer-inner">
        <Link className="footer-brand" to={url()}><img src="/images/stitch-sun-emblem.webp" width="40" height="40" alt=""/><span>{text('HOME-01')}<small>{copy.role}</small></span></Link>
        <SocialLinks labels/>
        <nav aria-label={copy.contact}>
          <Link to={url('privacy')}>{seed.section_labels.privacy}</Link>
          <Link to={url('future-plans')}>{seed.section_labels.future}</Link>
          <a href="#top">{copy.top}</a>
        </nav>
      </div>
    </footer>
  </div>
}
