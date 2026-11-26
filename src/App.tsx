import { useEffect, useState } from 'react'
import { HashRouter, Route, Routes, useLocation, useNavigate } from 'react-router'
import { Drawer, IconButton, Sidebar } from '@dovetail-ds/react'
import { CircleUserRound, Menu, Search } from './icons'
import { SiteFooter, Wordmark } from './components/chrome'
import { ErrorBoundary } from './components/ErrorBoundary'
import { PreferencesProvider } from './components/Preferences'
import { QuickViewProvider } from './components/QuickView'
import { SearchSheet } from './components/SearchSheet'
import { usePreferences } from './lib/preferences'
import { currentNavId, navItem, navSections } from './nav'
import { Landing } from './pages/Dummy'
import { CertificationGuide, CrossContactGuide, LabelsGuide, PlacesGuide, StartPage } from './pages/Guides'
import { Home } from './pages/Home'
import { AboutPage, CreditsPage, PrivacyPage, TermsPage } from './pages/Info'
import { NotFound } from './pages/NotFound'
import { PlaceDetail, PlacesPage } from './pages/Places'
import { ProductDetail, ProductsPage } from './pages/Products'
import { RecipeDetail, RecipesPage } from './pages/Recipes'

const sidebarSections = navSections.map((s) => ({
  title: s.title,
  items: s.items.map((i) => ({ id: i.id, label: i.label, href: i.path && `#${i.path}` })),
}))

const COLLAPSED_KEY = 'sans:sidebar'

// The sidebar sits beside the page from this width; below it, it opens as a drawer.
const wide = () => typeof window.matchMedia === 'function' && window.matchMedia('(min-width: 960px)').matches

function loadCollapsed() {
  try {
    return window.localStorage.getItem(COLLAPSED_KEY) === 'collapsed'
  } catch {
    return false
  }
}

function Shell() {
  const location = useLocation()
  const navigate = useNavigate()
  const { openSheet } = usePreferences()
  const [searching, setSearching] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(loadCollapsed)

  // Each new page starts at the top, like turning a page.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  const current = currentNavId(location.pathname, location.search)
  // The Places map fills the screen: no footer under it.
  const immersive = location.pathname === '/places' && new URLSearchParams(location.search).get('view') !== 'list'

  const go = (id: string) => {
    setDrawerOpen(false)
    if (id === 'preferences') return openSheet()
    const item = navItem(id)
    if (item?.path) navigate(item.path)
  }

  const toggleMenu = () => {
    if (!wide()) return setDrawerOpen(true)
    const next = !collapsed
    setCollapsed(next)
    try {
      window.localStorage.setItem(COLLAPSED_KEY, next ? 'collapsed' : 'open')
    } catch {
      // Storage may be blocked; the choice then lasts for this visit only.
    }
  }

  const sections = (inDrawer: boolean) => (
    <Sidebar
      sections={sidebarSections}
      current={current}
      onNavigate={go}
      width="100%"
      header={inDrawer ? undefined : <Wordmark />}
      // In the drawer, the panel is the surface: no second background or rule.
      style={inDrawer ? { background: 'transparent', border: 0, padding: 0 } : undefined}
    />
  )

  return (
    <div className={collapsed ? 'shell shell--collapsed' : 'shell'}>
      <aside className="shell-side">{sections(false)}</aside>
      <div className="shell-body">
        <header className="topbar">
          <IconButton label="Menu" aria-expanded={!collapsed} onClick={toggleMenu}>
            <Menu />
          </IconButton>
          <span className="topbar-brand">
            <Wordmark />
          </span>
          <span className="topbar-actions">
            <IconButton label="Search" onClick={() => setSearching(true)}>
              <Search />
            </IconButton>
            <IconButton label="Your preferences" onClick={openSheet}>
              <CircleUserRound />
            </IconButton>
          </span>
        </header>
        <main className={immersive ? 'app-main app-main--immersive' : 'app-main'}>
          {/* Keyed on the path so a crash resets on navigation. */}
          <div className="page" key={location.pathname}>
            <ErrorBoundary>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/start" element={<StartPage />} />
                <Route path="/guides/labels" element={<LabelsGuide />} />
                <Route path="/guides/cross-contact" element={<CrossContactGuide />} />
                <Route path="/guides/certification" element={<CertificationGuide />} />
                <Route path="/guides/places" element={<PlacesGuide />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/:id" element={<ProductDetail />} />
                <Route path="/recipes" element={<RecipesPage />} />
                <Route path="/recipes/:id" element={<RecipeDetail />} />
                <Route path="/places" element={<PlacesPage />} />
                <Route path="/places/:id" element={<PlaceDetail />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/credits" element={<CreditsPage />} />
                <Route path="/dummy" element={<Landing />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </ErrorBoundary>
            {!immersive && <SiteFooter />}
          </div>
        </main>
      </div>
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} side="left" width={300} title={<Wordmark />}>
        {sections(true)}
      </Drawer>
      <SearchSheet open={searching} onClose={() => setSearching(false)} />
    </div>
  )
}

function App() {
  return (
    <HashRouter>
      <PreferencesProvider>
        <QuickViewProvider>
          <Shell />
        </QuickViewProvider>
      </PreferencesProvider>
    </HashRouter>
  )
}

export default App
