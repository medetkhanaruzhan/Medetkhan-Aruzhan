import {useLocation, useNavigate} from 'react-router-dom'
import {usePortfolio} from '../hooks/usePortfolio'
import {remember} from '../hooks/preferences'
import {languageNames} from '../locales/ui'

export function LanguageSelector({onSelect}: {onSelect?: () => void}) {
  const {locale, copy} = usePortfolio()
  const location = useLocation()
  const navigate = useNavigate()
  return <div className="language-switch" role="group" aria-label={copy.language}>
    {(['kk','ru','en','nl'] as const).map(code => <button key={code} type="button" lang={code} aria-label={languageNames[code]} aria-pressed={code === locale} onClick={() => {
      remember('portfolio-language', code)
      const remainder = location.pathname.split('/').slice(2).join('/')
      void navigate('/'+code+(remainder ? '/'+remainder : '')+location.search+location.hash)
      onSelect?.()
    }}>{code.toUpperCase()}</button>)}
  </div>
}
