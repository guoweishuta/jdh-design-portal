import { useMemo } from 'react'
import { Home } from './pages/Home'
import { GenUI } from './pages/GenUI'
import { Guidelines } from './pages/Guidelines'
import { Skills } from './pages/Skills'
import { SkillDetail } from './pages/SkillDetail'
import { Research } from './pages/Research'
import { ResearchDetail } from './pages/ResearchDetail'
import { Components } from './pages/Components'
import { PageLayout } from './components/PageLayout'

const routes = {
  '/': Home,
  '/gen-ui': GenUI,
  '/guidelines': Guidelines,
  '/skills': Skills,
  '/components': Components,
  '/research': Research,
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  const researchDetailMatch = path.match(/^\/research\/([^/]+)$/)
  const skillDetailMatch = path.match(/^\/skills\/([^/]+)$/)
  const Page = useMemo(() => routes[path as keyof typeof routes] ?? Home, [path])

  return (
    <PageLayout>
      {researchDetailMatch ? (
        <ResearchDetail slug={researchDetailMatch[1]} />
      ) : skillDetailMatch ? (
        <SkillDetail slug={skillDetailMatch[1]} />
      ) : (
        <Page />
      )}
    </PageLayout>
  )
}
