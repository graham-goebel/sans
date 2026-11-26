/**
 * The site's sections, as the sidebar lists them. Each item is an app path;
 * a path with a query opens a section already filtered. The one item with no
 * path, "Your preferences", opens the preferences sheet instead.
 */

export interface NavItem {
  id: string
  label: string
  path?: string
}

export interface NavSection {
  title?: string
  items: NavItem[]
}

export const navSections: NavSection[] = [
  { items: [{ id: 'home', label: 'Home', path: '/' }] },
  {
    title: 'Getting started',
    items: [
      { id: 'start', label: 'How sans works', path: '/start' },
      { id: 'preferences', label: 'Your preferences' },
      { id: 'guide-places', label: 'How we describe places', path: '/guides/places' },
    ],
  },
  {
    title: 'Recipes',
    items: [
      { id: 'recipes', label: 'All recipes', path: '/recipes' },
      { id: 'recipes-baking', label: 'Baking', path: '/recipes?filter=baking' },
      { id: 'recipes-breakfast', label: 'Breakfast', path: '/recipes?filter=breakfast' },
      { id: 'recipes-mains', label: 'Mains', path: '/recipes?filter=mains' },
      { id: 'recipes-desserts', label: 'Desserts', path: '/recipes?filter=desserts' },
      { id: 'recipes-quick', label: 'Under 30 minutes', path: '/recipes?filter=quick' },
    ],
  },
  {
    title: 'Products',
    items: [
      { id: 'products', label: 'All products', path: '/products' },
      { id: 'products-certified', label: 'Certified gluten-free', path: '/products?filter=certified' },
      { id: 'products-bread', label: 'Bread', path: '/products?filter=bread' },
      { id: 'products-pasta', label: 'Pasta', path: '/products?filter=pasta' },
      { id: 'products-baking', label: 'Baking', path: '/products?filter=baking' },
      { id: 'products-snacks', label: 'Snacks', path: '/products?filter=snacks' },
    ],
  },
  {
    title: 'Places',
    items: [
      { id: 'places', label: 'Map', path: '/places' },
      { id: 'places-list', label: 'All places', path: '/places?view=list' },
      { id: 'places-restaurant', label: 'Restaurants', path: '/places?view=list&filter=restaurant' },
      { id: 'places-cafe', label: 'Cafés', path: '/places?view=list&filter=cafe' },
      { id: 'places-bakery', label: 'Bakeries', path: '/places?view=list&filter=bakery' },
      { id: 'places-market', label: 'Markets', path: '/places?view=list&filter=market' },
    ],
  },
  {
    title: 'Guides',
    items: [
      { id: 'guide-labels', label: 'Reading labels', path: '/guides/labels' },
      { id: 'guide-cross-contact', label: 'Cross-contact', path: '/guides/cross-contact' },
      { id: 'guide-certification', label: 'Certification marks', path: '/guides/certification' },
      { id: 'about', label: 'About sans', path: '/about' },
    ],
  },
]

const items = navSections.flatMap((s) => s.items)

export const navItem = (id: string) => items.find((i) => i.id === id)

/** Which sidebar item the current address belongs to: the exact one, else its section's first. */
export function currentNavId(pathname: string, search: string) {
  const exact = items.find((i) => i.path === pathname + search)
  if (exact) return exact.id
  const [, section] = pathname.split('/')
  if (!section) return 'home'
  return items.find((i) => i.path === `/${section}`)?.id
}
