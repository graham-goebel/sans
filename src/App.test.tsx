import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import { places } from './data/places'
import { products } from './data/products'
import { recipes } from './data/recipes'

function visit(path: string) {
  window.location.hash = path
  return render(<App />)
}

const pages = [
  '/',
  '/recipes',
  '/products',
  '/places',
  '/places?view=list',
  '/about',
  '/privacy',
  '/terms',
  '/credits',
  ...recipes.map((r) => `/recipes/${r.id}`),
  ...products.map((p) => `/products/${p.id}`),
  ...places.map((p) => `/places/${p.id}`),
]

describe('every page', () => {
  it.each(pages)('%s renders a heading without crashing', (path) => {
    visit(path)
    expect(screen.getAllByRole('heading', { level: 1 }).length).toBeGreaterThan(0)
    expect(screen.queryByText('Something went wrong on this page')).toBeNull()
  })
})

describe('the shell', () => {
  it('says in the footer that the content is a prototype', () => {
    visit('/')
    expect(screen.getByRole('contentinfo').textContent).toMatch(/Prototype\..*unverified.*sample content/i)
  })

  it('lists the sections in a sidebar', () => {
    visit('/recipes')
    expect(screen.getByRole('link', { name: 'All recipes' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Restaurants' })).toBeTruthy()
  })

  it('keeps the sections on an item page and offers a way back', () => {
    visit(`/places/${places[0].id}`)
    expect(screen.getByRole('link', { name: 'All recipes' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Back to all places' })).toBeTruthy()
  })

  it('opens a subsection from the sidebar with its filter already on', async () => {
    visit('/')
    await userEvent.click(screen.getAllByRole('link', { name: 'Baking' })[0])
    expect(window.location.hash).toBe('#/recipes?filter=baking')
    expect(screen.getByRole('button', { name: 'Baking' }).getAttribute('aria-pressed')).toBe('true')
    const baking = recipes.filter((r) => r.category === 'baking').length
    expect(screen.getByText(new RegExp(`^${baking} recipes? match your filters$`))).toBeTruthy()
  })

  it('marks an unverified place and lists its sources', () => {
    const place = places.find((p) => p.verification === 'unverified')!
    visit(`/places/${place.id}`)
    expect(screen.getByText('Not yet confirmed')).toBeTruthy()
    expect(screen.getAllByText('Unverified').length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: new RegExp(place.sources[0].label) })).toBeTruthy()
  })

  it('shows a friendly page for unknown addresses', () => {
    visit('/nowhere')
    expect(screen.getByText('We couldn’t find that page')).toBeTruthy()
  })
})

describe('quick view', () => {
  it('opens a card in a sheet, with a way to the full page', async () => {
    visit('/recipes')
    const first = recipes[0]
    await userEvent.click(screen.getAllByRole('link', { name: first.title })[0])
    expect(window.location.hash).toBe('#/recipes')
    const sheet = await screen.findByRole('dialog')
    expect(sheet.textContent).toContain(first.dek)
    expect(sheet.textContent).toContain('Wheat-free')
    expect(screen.getByRole('button', { name: 'More options' })).toBeTruthy()
    await userEvent.click(screen.getByRole('button', { name: 'See the full recipe' }))
    expect(window.location.hash).toBe(`#/recipes/${first.id}`)
  })
})

describe('cards', () => {
  it('shows a featured partner as a logo card, named by its logo', () => {
    const featured = products.find((p) => p.featured)!
    visit('/products')
    const logo = screen.getByRole('img', { name: `${featured.brand}: ${featured.name}` })
    expect(logo.closest('a')?.getAttribute('href')).toBe(`#/products/${featured.id}`)
    expect(screen.getByText('Featured')).toBeTruthy()
  })

  it('leads each home row with a featured card', () => {
    const recipe = recipes.find((r) => r.featured)!
    visit('/')
    const logo = screen.getByRole('img', { name: `Featured recipe: ${recipe.title}` })
    expect(logo.closest('.rail > *')).toBe(logo.closest('.rail')?.firstElementChild)
    expect(screen.getByText('Your place, featured here').closest('a')?.getAttribute('href')).toBe('#/about')
  })

  it('keeps "Unverified" off place cards but on the place itself', () => {
    visit('/places?view=list')
    expect(document.querySelectorAll('.card-grid .card-wrap').length).toBeGreaterThan(0)
    expect(document.querySelector('.card-grid .flag--unverified')).toBeNull()
    visit(`/places/${places[0].id}`)
    expect(screen.getAllByText('Unverified').length).toBeGreaterThan(0)
  })
})

describe('products', () => {
  it('doesn’t show prices, which vary by shop', () => {
    visit('/products')
    expect(screen.queryByText(products[0].price)).toBeNull()
    visit(`/products/${products[0].id}`)
    expect(screen.queryByText(products[0].price)).toBeNull()
  })
})

describe('search', () => {
  it('opens with recommendations before anything is typed', async () => {
    visit('/')
    await userEvent.click(screen.getByRole('button', { name: 'Search' }))
    const sheet = await screen.findByRole('dialog')
    expect(sheet.textContent).toContain('Recommended')
    expect(sheet.textContent).toContain('Teocalli Cocina')
  })
})

describe('preferences', () => {
  it('opens from the profile button and remembers choices on this device', async () => {
    window.localStorage.clear()
    visit('/')
    await userEvent.click(screen.getAllByRole('button', { name: 'Your preferences' })[0])
    await screen.findByRole('dialog')
    await userEvent.click(screen.getByRole('checkbox', { name: /Coeliac disease/ }))
    await userEvent.click(screen.getByRole('checkbox', { name: /Wheat allergy/ }))
    const diet = screen.getByRole('group', { name: 'Diet type' })
    await userEvent.click(within(diet).getByRole('button', { name: 'Dairy-free' }))
    expect(JSON.parse(window.localStorage.getItem('sans:preferences')!)).toMatchObject({
      conditions: ['coeliac', 'wheat-allergy'],
      avoid: ['dairy'],
    })
  })

  it('starts recipes filtered to what you avoid', () => {
    window.localStorage.setItem('sans:preferences', JSON.stringify({ avoid: ['dairy'] }))
    visit('/recipes')
    const dairyFree = recipes.filter((r) => r.traits.includes('dairy-free')).length
    expect(screen.getByRole('button', { name: 'Dairy-free' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByText(new RegExp(`^${dairyFree} recipes? match your filters$`))).toBeTruthy()
    window.localStorage.clear()
  })

  it('warns people with coeliac disease about shared kitchens, including from older saved preferences', () => {
    window.localStorage.setItem('sans:preferences', JSON.stringify({ condition: 'coeliac' }))
    const shared = places.find((p) => p.safety === 'gf-options')!
    visit(`/places/${shared.id}`)
    expect(screen.getByText('Shared kitchen')).toBeTruthy()
    window.localStorage.clear()
  })

  it('still works when storage is blocked', () => {
    const getItem = Storage.prototype.getItem
    Storage.prototype.getItem = () => {
      throw new Error('blocked')
    }
    visit('/')
    expect(screen.getAllByRole('heading', { level: 1 }).length).toBeGreaterThan(0)
    Storage.prototype.getItem = getItem
  })
})

describe('places map', () => {
  it('opens on a full-screen map with the filters on it, and switches to the list and back', async () => {
    visit('/places')
    const filters = await screen.findByRole('group', { name: 'Filter places' })
    expect(filters.closest('.map-overlay')).toBeTruthy()
    expect(screen.queryByText('Eat out,')).toBeNull()
    expect(document.querySelector('.site-footer')).toBeNull()

    await userEvent.click(within(filters).getByRole('button', { name: /100% gluten-free/ }))
    expect(within(filters).getByRole('button', { name: /100% gluten-free/ }).getAttribute('aria-pressed')).toBe('true')

    await userEvent.click(screen.getByRole('tab', { name: 'List' }))
    expect(window.location.hash).toBe('#/places?view=list')
    expect(document.querySelector('.card-grid')).toBeTruthy()
    await userEvent.click(screen.getByRole('tab', { name: 'Map' }))
    expect(window.location.hash).toBe('#/places')
  })

  it('explains when location is turned off', async () => {
    const original = navigator.geolocation
    Object.defineProperty(navigator, 'geolocation', {
      configurable: true,
      value: { getCurrentPosition: (_ok: unknown, fail: (e: object) => void) => fail({ code: 1, PERMISSION_DENIED: 1 }) },
    })
    visit('/places')
    await userEvent.click(await screen.findByRole('button', { name: 'Near me' }))
    expect(screen.getByRole('status').textContent).toMatch(/Location is turned off/)
    Object.defineProperty(navigator, 'geolocation', { configurable: true, value: original })
  })
})

describe('listing filters', () => {
  it('narrows the recipe grid when a chip is pressed', async () => {
    visit('/recipes')
    expect(screen.getByText(`${recipes.length} recipes`)).toBeTruthy()
    await userEvent.click(screen.getByRole('button', { name: 'Vegan' }))
    const vegan = recipes.filter((r) => r.traits.includes('vegan')).length
    expect(screen.getByText(new RegExp(`^${vegan} recipes? match your filters$`))).toBeTruthy()
  })
})
