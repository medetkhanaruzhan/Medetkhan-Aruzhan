import type { Locale } from '../types/portfolio'

// Stable API category keys remain editable in the CMS; known labels are localized here.
const labels: Record<string, Record<Locale, string>> = {
  'Web applications': {en:'Web applications', kk:'Веб-қосымшалар', ru:'Веб-приложения', nl:'Webapplicaties'},
  'Python & data': {en:'Python & data', kk:'Python және деректер', ru:'Python и данные', nl:'Python en data'},
  'Full-stack': {en:'Full-stack', kk:'Толық стек', ru:'Полный стек', nl:'Full-stack'},
  Coursework: {en:'Coursework', kk:'Оқу жұмыстары', ru:'Учебные работы', nl:'Studieopdrachten'},
  'Cloud tools': {en:'Cloud tools', kk:'Бұлттық құралдар', ru:'Облачные инструменты', nl:'Cloudtools'},
  'Games & graphics': {en:'Games & graphics', kk:'Ойындар және графика', ru:'Игры и графика', nl:'Spellen en graphics'},
  'System design': {en:'System design', kk:'Жүйелерді жобалау', ru:'Проектирование систем', nl:'Systeemontwerp'},
}

export function projectCategory(category: string, locale: Locale): string {
  return labels[category]?.[locale] ?? category
}
