import { AdminApp } from './pages/AdminApp'
import { PortfolioProvider } from './hooks/PortfolioProvider'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes, useParams, useLocation } from 'react-router-dom'
import { preferredLocale } from './hooks/preferences'
import { PortfolioLayout } from './layouts/PortfolioLayout'
import {
  AboutPage, ActivitiesPage, EducationPage, FuturePage, HomePage,
  NotFoundPage, PrivacyPage, ProjectDetailsPage, ProjectsPage, SkillsPage,
} from './pages/PortfolioPages'
import { ContactPage } from './pages/ContactPage'
import { isLocale } from './types/portfolio'
import './styles/site.css'

function LocaleBoundary() {
  const { locale } = useParams()
  return isLocale(locale) ? <PortfolioProvider locale={locale}><PortfolioLayout /></PortfolioProvider> : <Navigate to={'/' + preferredLocale()} replace />
}
function UniversityRedirect() {
  const {locale} = useParams()
  const {search, hash} = useLocation()
  return <Navigate to={`/${locale}/university-life${search}${hash}`} replace/>
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {["admin","admin/login","admin/profile","admin/education","admin/projects","admin/skills","admin/activities","admin/achievements","admin/translations","admin/messages","admin/settings"].map(path=><Route key={path} path={path} element={<AdminApp/>}/>)}
        <Route index element={<Navigate to={'/' + preferredLocale()} replace />}/>
        <Route path=":locale" element={<LocaleBoundary/>}>
          <Route index element={<HomePage/>}/>
          <Route path="about" element={<AboutPage/>}/>
          <Route path="education" element={<EducationPage/>}/>
          <Route path="projects" element={<ProjectsPage/>}/>
          <Route path="projects/:slug" element={<ProjectDetailsPage/>}/>
          <Route path="skills" element={<SkillsPage/>}/>
          <Route path="university-life" element={<ActivitiesPage/>}/>
          {['achievements','activities','university-activities'].map(path => <Route key={path} path={path} element={<UniversityRedirect/>}/>)}
          <Route path="future-plans" element={<FuturePage/>}/>
          <Route path="contact" element={<ContactPage/>}/>
          <Route path="privacy" element={<PrivacyPage/>}/>
          <Route path="*" element={<NotFoundPage/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
