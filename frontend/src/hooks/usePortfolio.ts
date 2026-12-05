import { useParams } from 'react-router-dom'
import { ui } from '../locales/ui'
import { portfolio } from '../services/content'
import { useRemoteSeed } from './PortfolioProvider'
import { isLocale } from '../types/portfolio'

export function usePortfolio() {
  const { locale: routeLocale } = useParams()
  const locale = isLocale(routeLocale) ? routeLocale : 'en'
  const remote = useRemoteSeed()
  return {locale, copy: ui[locale], ...portfolio(locale, remote ?? undefined), url: (path = '') => '/' + locale + (path ? '/' + path : '')}
}
