import {usePortfolio} from '../hooks/usePortfolio'

export function SkillsCollection() {
  const {skills, seed} = usePortfolio()
  const categories = [...new Set(skills.map(skill => skill.category ?? 'programming'))]
  return <div className="skill-collection">{categories.map((category, index) => <article className="skill-panel grid-paper" key={category}>
    <span className="eyebrow skill-number" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>
    <h2>{seed.skill_category_labels[category] ?? category}</h2>
    <ul className="skill-list">{skills.filter(skill => (skill.category ?? 'programming') === category).map(skill => <li key={skill.id}>{skill.text}</li>)}</ul>
  </article>)}</div>
}
