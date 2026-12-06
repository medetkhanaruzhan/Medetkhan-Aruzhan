import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Action, AchievementCard, Empty, Gallery, PageHeading, Portrait, ProjectCard, Tags } from '../components/Editorial'
import { usePortfolio } from '../hooks/usePortfolio'
import { mediaUrl, safeUrl } from '../services/content'
import { projectCategory } from '../locales/projectCategories'

export function HomePage() {
  const {copy, text, url, seed, socials, projects, skills} = usePortfolio()
  return <>
    <section className="shell hero">
      <div className="hero-intro">
        <p className="eyebrow hero-role">{copy.role}</p>
        <h1>{text('HOME-01')}</h1>
        <p className="hero-title">{seed.professional_title || copy.title}</p>
        <div className="hero-summary mosaic-edge"><p>{text('HOME-02')}</p></div>
        <div className="hero-links">
          <div className="actions"><Action to={url('projects')}>{copy.viewWork}</Action><Action quiet to={url('about')}>{copy.about}</Action></div>
          {socials.length > 0 && <ul className="inline-links">{socials.map(link => <li key={link.url}><a href={link.url} rel="me">{link.label}</a></li>)}</ul>}
        </div>
      </div>
      <div className="hero-visual">
        <div className="portrait-frame"><Portrait /><div className="portrait-caption"><span>KBTU</span><span>{seed.section_labels.education}</span></div></div>
      </div>
    </section>
    <section className="section section-rule"><div className="shell">
      <div className="section-head"><div><p className="eyebrow">{seed.section_labels.about}</p><h2>{copy.story}</h2></div><Link className="text-link" to={url('about')}>{copy.about}</Link></div>
      <div className="story-panel"><div><p className="eyebrow">{copy.school}</p><p className="story-copy">{text('ABOUT-01')}</p><p>{text('EDU-02')}</p></div>
        <div className="story-side"><span className="serif-callout">Python</span><p>{skills[0]?.text}</p><Link className="text-link" to={url('skills')}>{seed.section_labels.skills}</Link></div>
      </div>
    </div></section>
    <section className="section education-band"><div className="shell">
      <div className="section-head"><div><p className="eyebrow">{copy.academic}</p><h2>{seed.section_labels.education}</h2></div><Link className="text-link" to={url('education')}>{copy.courses}</Link></div>
      <div className="education-preview"><div><p className="eyebrow">{copy.current}</p><h3>KBTU</h3><p>{text('EDU-01')}</p></div>
        <div><p className="eyebrow">{copy.highSchool}</p><h3>№ 39</h3><p>{text('EDU-02')} {text('EDU-03')}</p></div>
      </div>
    </div></section>
    <section className="section section-rule"><div className="shell">
      <div className="section-head"><div><p className="eyebrow">{copy.collection}</p><h2>{copy.selected}</h2></div><Link className="text-link" to={url('projects')}>{copy.projects}</Link></div>
      {projects.length ? <div className="projects project-grid">{projects.slice(0, 3).map(project => <ProjectCard key={project.slug} project={project} />)}</div> : <Empty>{copy.projectEmpty}</Empty>}
    </div></section>
    <section className="shell section campus-preview">
      <div><p className="eyebrow">{seed.section_labels.activities}</p><h2>{copy.activityName}</h2><p>{text('ACT-01')}</p><Link className="text-link" to={url('university-life')}>{copy.activities}</Link></div>
      <AchievementCard/>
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
  return <>
    <PageHeading title={seed.section_labels.about} kicker={copy.role}>{text('HOME-02')}</PageHeading>
    <section className="shell editorial-split section">
      <div className="prose-stack">
        <div><h2>{copy.story}</h2><p>{text('ABOUT-01')}</p></div>
        <div><h2>{copy.school}</h2><p>{text('EDU-02')} {text('EDU-03')}</p></div>
        <div><h2>{copy.current}</h2><p>{text('EDU-01')}</p><Link className="text-link" to={url('education')}>{seed.section_labels.education}</Link></div>
        {interests.length > 0 && <div><h2>{copy.interests}</h2>{interests.map(record => <p key={record.id}>{record.text}</p>)}</div>}
      </div>
      <Portrait />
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
    <section className="shell section timeline">
      <h2>{copy.academic}</h2>
      <ol>
        <li><h3>{copy.highSchool}</h3><p>{text('EDU-02')} {text('EDU-03')}</p></li>
        <li><h3>{copy.university}</h3><p>{text('EDU-01')}</p></li>
        {records("education").filter(r=>!["EDU-01","EDU-02","EDU-03"].includes(r.id)).map(r=><li key={r.id}><p>{r.text}</p></li>)}
      </ol>
      <div className="semester-picker">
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
  const {copy, seed, skills} = usePortfolio()
  const categories = [...new Set(skills.map(skill => skill.category ?? 'programming'))]
  return <>
    <PageHeading title={seed.section_labels.skills} kicker={copy.learning} />
    <section className="shell section editorial-rows">{categories.map(category => <article key={category}>
      <h2>{seed.skill_category_labels[category] ?? category}</h2>
      <ul>{skills.filter(skill => (skill.category ?? 'programming') === category).map(skill => <li key={skill.id}>{skill.text}</li>)}</ul>
    </article>)}</section>
  </>
}

export function ActivitiesPage() {
  const {copy, seed, records} = usePortfolio()
  return <>
    <PageHeading title={seed.section_labels.activities} kicker={copy.role} />
    <section className="shell section editorial-split"><article className="prose-stack"><h2>{copy.activityName}</h2>{records("activities").map(r=><p key={r.id}>{r.text}</p>)}</article>
      <Gallery items={[]} fallback />
    </section>
  </>
}

export function AchievementsPage() {
  const {copy, seed, records} = usePortfolio()
  return <><PageHeading title={seed.section_labels.achievements} kicker={copy.role} /><section className="shell section"><AchievementCard />{records("achievements").filter(r=>r.id!=="ACH-01").map(r=><article key={r.id} className="award"><p>{r.text}</p></article>)}</section></>
}

export function FuturePage() {
  const {copy, seed, records} = usePortfolio()
  const goals = records('future')
  return <><PageHeading title={seed.section_labels.future} kicker={copy.role}/><section className="shell section">
    {goals.length ? <ul className="course-list">{goals.map(goal => <li key={goal.id}>{goal.text}</li>)}</ul> : <Empty>{copy.plansEmpty}</Empty>}
  </section></>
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
