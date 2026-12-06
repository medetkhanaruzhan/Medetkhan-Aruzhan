import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Action, Empty, Gallery, PageHeading, Portrait, ProjectCard, Tags, Photo, Paragraphs } from '../components/Editorial'
import { usePortfolio } from '../hooks/usePortfolio'
import { mediaUrl, safeUrl } from '../services/content'
import { projectCategory } from '../locales/projectCategories'
import {SocialLinks} from '../components/SocialLinks'
import {SkillsCollection} from '../components/SkillsCollection'
import {editorial} from '../locales/editorial'

export function HomePage() {
  const {copy, text, url, seed, projects, locale, records} = usePortfolio()
  return <>
    <section className="shell hero">
      <div className="hero-intro">
        <p className="eyebrow hero-role">{copy.role}<span aria-hidden="true"> / </span><span className="edition">{editorial[locale].edition}</span></p>
        <h1>{text('HOME-01')}</h1>
        <p className="hero-title">{seed.professional_title || copy.title}</p>
        <div className="hero-summary"><p>{text('HOME-02')}</p></div>
        <div className="hero-links">
          <div className="actions"><Action to={url('projects')}>{copy.viewWork}<span aria-hidden="true"> →</span></Action><Action quiet to={url('about')}>{copy.about}</Action></div>
          <SocialLinks/>
        </div>
      </div>
      <div className="hero-visual">
        <img className="hero-medallion" src="/images/stitch-sun-emblem.webp" alt="" width="80" height="80"/><div className="portrait-frame"><Portrait /><div className="portrait-caption"><span>KBTU</span><span>{copy.role.split('·')[1]?.trim()}</span></div></div>
      </div>
    </section>
    <section className="section section-rule"><div className="shell">
      <div className="section-head"><div><p className="eyebrow">{copy.collection}</p><h2>{copy.selected}</h2></div><Link className="text-link" to={url('projects')}>{copy.projects}</Link></div>
      {projects.length ? <div className="projects project-grid">{projects.slice(0, 3).map(project => <ProjectCard key={project.slug} project={project} />)}</div> : <Empty>{copy.projectEmpty}</Empty>}
    </div></section>
    <section className="section skills-band"><div className="shell">
      <div className="section-head"><div><p className="eyebrow">{copy.learning}</p><h2>{editorial[locale].tools}</h2></div><Link className="text-link" to={url('skills')}>{seed.section_labels.skills}</Link></div>
      <SkillsCollection/>
    </div></section>
    <section className="shell section campus-preview">
      <div><p className="eyebrow">{seed.section_labels.activities}</p><h2>{copy.activityName}</h2><p>{text('ACT-01')}</p><Link className="text-link" to={url('university-life')}>{copy.activities}</Link></div>
      <Photo item={records("activities")[0]?.media?.[0]} className="campus-photo"/>
    </section>
    <section className="cta-band section"><div className="shell section-head">
      <div><p className="eyebrow">{seed.section_labels.contact}</p><h2>{copy.contact}</h2><p>{copy.contactLead}</p></div>
      <Action to={url('contact')}>{seed.section_labels.contact}</Action>
    </div></section>
  </>
}

export function AboutPage() {
  const {copy, text, seed, records, url} = usePortfolio()
  const interests = records('interests')
  const museumPhotos = interests[0]?.media ?? []
  const libraryPhoto = interests[1]?.media?.[0]
  return <>
    <PageHeading title={seed.section_labels.about} kicker={copy.role}/>
    <section className="shell section about-editorial">
      <div className="about-opening">
        <article className="prose-stack">
          <h2>{copy.story}</h2>
          <Paragraphs text={text('ABOUT-01')}/>
        </article>
        <Photo item={libraryPhoto} className="about-feature-photo"/>
      </div>
      <div className="about-culture">
        <div className="about-museum-grid">
          {museumPhotos.map(image => <Photo key={image.source} item={image}/>)}
        </div>
        <article className="prose-stack about-interests-copy">
          <h3>{copy.interests}</h3>
          {interests.map(record => <Paragraphs key={record.id} text={record.text}/>)}
          <Link className="text-link" to={url('education')}>{seed.section_labels.education} →</Link>
        </article>
      </div>
    </section>
  </>
}

export function EducationPage() {
  const {copy, records, text, seed} = usePortfolio()
  const [params, setParams] = useSearchParams()
  const raw = params.get('semester')
  const semester = raw === 'additional' ? null : /^[1-5]$/.test(raw ?? '') ? Number(raw) : 1
  const courses = records('courses').filter(course => course.semester === semester)
  const label = semester === null ? copy.moreCourses : copy.semesters + ' ' + semester
  return <>
    <PageHeading title={seed.section_labels.education} kicker={copy.role} />
    <section className="shell section academic-layout"><div className="timeline">
      <h2>{copy.academic}</h2>
      <ol>
        <li><h3>{copy.highSchool}</h3><p>{text('EDU-02')} {text('EDU-03')}</p></li>
        <li><h3>{copy.university}</h3><p>{text('EDU-01')}</p></li>
        {records("education").filter(r=>!["EDU-01","EDU-02","EDU-03"].includes(r.id)).map(r=><li key={r.id}><p>{r.text}</p></li>)}
      </ol>
      </div><Photo item={records("education").find(r => r.id === "EDU-01")?.media?.[0]} className="education-photo"/></section>
    <section className="shell section courses-section"><div className="semester-picker">
        <label htmlFor="semester">{copy.courses}</label>
        <select id="semester" value={semester ?? 'additional'} onChange={e => setParams({semester: e.target.value}, {replace: true})}>
          {[1,2,3,4,5].map(number => <option key={number} value={number}>{copy.semesters} {number}</option>)}
          <option value="additional">{copy.moreCourses}</option>
        </select>
      </div>
      <div className="course-panel" aria-live="polite">
        <h3>{label}</h3>
        <ul className="course-list">{courses.map(course => <li key={course.id}>{course.text}</li>)}</ul>
      </div>
    </section>
  </>
}

export function ProjectsPage() {
  const {copy, seed, projects, locale} = usePortfolio()
  const [params, setParams] = useSearchParams()
  const categories = [...new Set(projects.map(project => project.category))].sort()
  const wanted = params.get('category')
  const selected = wanted && categories.includes(wanted) ? wanted : ''
  const visible = selected ? projects.filter(project => project.category === selected) : projects
  return <>
    <PageHeading title={seed.section_labels.projects} kicker={copy.collection} />
    <section className="shell section">
      {categories.length > 1 && <div className="semester-picker"><label htmlFor="category">{copy.filter}</label>
        <select id="category" value={selected} onChange={e => setParams(e.target.value ? {category:e.target.value} : {}, {replace:true})}>
          <option value="">{copy.all}</option>{categories.map(category => <option key={category} value={category}>{projectCategory(category, locale)}</option>)}
        </select>
      </div>}
      {visible.length ? <div className="projects project-grid">{visible.map(project => <ProjectCard key={project.slug} project={project} />)}</div>
        : <Empty>{projects.length ? copy.noResults : copy.projectEmpty}</Empty>}
    </section>
  </>
}

export function ProjectDetailsPage() {
  const {slug} = useParams()
  const {copy, url, projects, locale} = usePortfolio()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <NotFoundPage projects />
  const cover = mediaUrl(project.cover_image?.source)
  const github = safeUrl(project.github_url)
  const demo = safeUrl(project.live_demo_url)
  return <>
    <PageHeading title={project.title} kicker={projectCategory(project.category, locale)}>{project.short_description}</PageHeading>
    <section className="shell section prose-stack">
      <Link className="text-link" to={url('projects')}>{copy.projects}</Link>
      {cover && <img className="project-cover" src={cover} alt={project.cover_image?.alt ?? ''}/>}
      <p>{project.detailed_description}</p>
      {project.personal_contribution && <div><h2>{copy.contribution}</h2><p>{project.personal_contribution}</p></div>}
      {project.technologies.length > 0 && <div><h2>{copy.technologies}</h2><Tags tags={project.technologies}/></div>}
      {project.development_status && <p>{project.development_status}</p>}
      {(github || demo) && <ul className="inline-links">{github && <li><a href={github}>{copy.source}</a></li>}{demo && <li><a href={demo}>{copy.demo}</a></li>}</ul>}
      <Gallery items={project.gallery ?? []} />
    </section>
  </>
}

export function SkillsPage() {
  const {copy, seed} = usePortfolio()
  return <>
    <PageHeading title={seed.section_labels.skills} kicker={copy.learning}/>
    <section className="shell section"><SkillsCollection/></section>
  </>
}

export function ActivitiesPage() {
  const {copy, seed, records, locale} = usePortfolio()
  const activities = records('activities')
  const achievements = records('achievements')
  const activityMedia = activities[0]?.media ?? []
  return <>
    <PageHeading title={seed.section_labels.activities} kicker={copy.role}/>
    <section className="shell section university-story">
      <div className="university-lead">
        <article className="prose-stack">
          <p className="eyebrow">{editorial[locale].community}</p>
          <h2>{copy.activityName}</h2>
          {activities.map(record => <Paragraphs key={record.id} text={record.text}/>)}
        </article>
        <div className="university-media-stack">
          <Photo item={activityMedia[0]} className="university-featured"/>
          {(activityMedia[2] || activityMedia[1]) && (
            <div className="university-supporting">
              <Photo item={activityMedia[2]} className="university-card-photo"/>
              <Photo item={activityMedia[1]} className="university-hall-photo"/>
            </div>
          )}
        </div>
      </div>
      <div className="university-recognition editorial-split">
        <Photo item={achievements[0]?.media?.[0]} className="university-award-photo"/>
        <article className="prose-stack">
          <p className="eyebrow">2026 · {copy.awards}</p>
          <h2>{copy.award}</h2>
          {achievements.map(record => <Paragraphs key={record.id} text={record.text}/>)}
        </article>
      </div>
    </section>
  </>
}

export function FuturePage() {
  const {copy, seed, records, locale} = usePortfolio()
  const goals = records('future')
  return <><PageHeading title={seed.section_labels.future} kicker={copy.role}/>
    {goals.map(goal => <section key={goal.id} className="shell section future-essay">
      <article className="prose-stack"><h2>{goal.title}</h2><Paragraphs text={goal.text}/></article>
      <div className="future-photographs">{goal.media?.map(image => <Photo key={image.source} item={image}/>)}</div>
      {!!goal.media?.length && <p className="photo-note">{editorial[locale].futureNote}</p>}
    </section>)}
  </>
}

export function PrivacyPage() {
  const {copy, seed, text} = usePortfolio()
  return <><PageHeading title={seed.section_labels.privacy} kicker={copy.collection}/><section className="shell section privacy-copy">
    <p>{text('PRIV-01')}</p>
  </section></>
}

export function NotFoundPage({projects = false}: {projects?: boolean}) {
  const {copy, url} = usePortfolio()
  return <><PageHeading title={copy.notFound}/><section className="shell section"><Action to={url(projects ? 'projects' : '')}>{projects ? copy.projects : copy.goHome}</Action></section></>
}
