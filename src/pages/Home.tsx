import { Button, Cover, Heading, Image, Link, Section, SplitBlock, Stack, Text } from '@dovetail-ds/react'
import { PartnerSlotCard, PlaceCard, ProductCard, RecipeCard } from '../components/cards'
import { ButtonLink } from '../components/layout'
import { Rail } from '../components/Rail'
import { unsplash } from '../data/images'
import { places } from '../data/places'
import { products } from '../data/products'
import { recipes } from '../data/recipes'
import { usePreferences } from '../lib/preferences'

// The promoted slot, picked by id so it's easy to swap.
const partnerProduct = products.find((p) => p.id === 'bronze-cut-rigatoni')!
const denverPhoto = unsplash('1414235077428-338989a2e8c0', 1600)
const dedicatedCount = places.filter((p) => p.safety === 'dedicated').length

/** Each row leads with its featured card. */
const featuredFirst = <T extends { featured?: unknown }>(items: T[]) =>
  [...items].sort((a, b) => Number(!!b.featured) - Number(!!a.featured))

/** Where to begin: the guides, and the preferences that tailor the rest. */
const starters = [
  { href: '#/start', title: 'How sans works', text: 'The three sections, and what the notes on each entry mean.' },
  { href: '#/guides/labels', title: 'Reading labels', text: 'Barley, rye, malt and the other names gluten goes by.' },
  { href: '#/guides/cross-contact', title: 'Cross-contact', text: 'Shared fryers, toasters and pasta water, and what to ask.' },
  { href: '#/guides/certification', title: 'Certification marks', text: 'What a mark adds over a plain gluten-free label.' },
]

export function Home() {
  const { openSheet } = usePreferences()

  return (
    <>
      <Section spacing="compact">
        <Stack gap="xl">
          <Stack gap="sm">
            <Heading level={1} size="display-lg">
              The gluten-free companion
            </Heading>
            <Text variant="lead" measure="narrow">
              Recipes, groceries and places to eat, each with a plain note on how it handles gluten. Starting in
              Denver.
            </Text>
          </Stack>

          <Stack gap="md">
            <Heading level={2} size="heading-lg">
              Start here
            </Heading>
            <ul className="link-list">
              {starters.map((s) => (
                <li key={s.href}>
                  <Link href={s.href}>{s.title}</Link>
                  <Text variant="small" tone="secondary">
                    {s.text}
                  </Text>
                </li>
              ))}
              <li>
                <Button variant="ghost" size="sm" onClick={openSheet}>
                  Set your preferences
                </Button>
                <Text variant="small" tone="secondary">
                  Say why you eat gluten-free and what else you avoid, and the lists start filtered to match.
                </Text>
              </li>
            </ul>
          </Stack>
        </Stack>
      </Section>

      {/* The three sections, each a swipeable row */}
      <Section>
        <Stack gap="2xl">
          <Rail title="Recipes" subline="Gluten-free as written, from quick bowls to a weekend sourdough." to="/recipes">
            {featuredFirst(recipes).map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </Rail>
          <Rail title="Products" subline="Groceries worth knowing about, certified or not." to="/products" size="narrow">
            {featuredFirst(products).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </Rail>
          <Rail title="Places" subline="Where to eat and shop in Denver." to="/places">
            {!places.some((p) => p.featured) && <PartnerSlotCard />}
            {featuredFirst(places).map((p) => (
              <PlaceCard key={p.id} place={p} />
            ))}
          </Rail>
        </Stack>
      </Section>

      {/* Denver: where sans is starting, and how far along it is */}
      <Section>
        <Stack gap="lg">
          <Heading level={2} size="heading-xl">
            Denver, first look
          </Heading>
          <Cover
            src={denverPhoto}
            alt=""
            ratio="4:3"
            radius="container"
            eyebrow={`${places.length} places, ${dedicatedCount} reported 100% gluten-free`}
            title="Denver"
            actions={
              <ButtonLink to="/places" variant="secondary">
                See Denver places
              </ButtonLink>
            }
          />
          <Text variant="lead">
            We’ve gathered Denver’s gluten-free restaurants, bakeries and markets from public listings and press, and
            we’re confirming each one directly. Until a place is confirmed, it’s marked unverified.
          </Text>
        </Stack>
      </Section>

      {/* Promoted: a partner product */}
      <SplitBlock
        tone="secondary-muted"
        eyebrow="Partner pick"
        title={partnerProduct.name}
        body={partnerProduct.description}
        points={['Certified gluten-free', 'Holds its bite, even reheated', 'Corn and rice, nothing else']}
        actions={
          <ButtonLink to={`/products/${partnerProduct.id}`} variant="primary">
            See the pasta
          </ButtonLink>
        }
        media={<Image src={partnerProduct.image} alt={partnerProduct.name} ratio="4:3" radius="container" />}
      >
        <Text variant="fine">Sponsored. Brands can’t buy a place in our tested lists.</Text>
      </SplitBlock>
    </>
  )
}
