import type { ReactNode } from 'react'
import { Breadcrumbs, Callout, Heading, Prose, Section, Stack, Text } from '@dovetail-ds/react'
import { site } from '../site'

const UPDATED = 'September 2026'

interface ArticlePageProps {
  /** The sidebar section the page belongs to, for the breadcrumb. */
  section: string
  title: string
  /** Shows when the text was last changed; for the policy pages. */
  dated?: boolean
  draft?: boolean
  children: ReactNode
}

/** A page of prose: breadcrumb, title and the text at reading width. */
export function ArticlePage({ section, title, dated = false, draft = false, children }: ArticlePageProps) {
  return (
    <>
      <Section spacing="compact" width="narrow">
        <Stack gap="xl">
          <Stack gap="sm">
            <Breadcrumbs items={[{ label: 'Home', href: '#/' }, { label: section }, { label: title }]} />
            <Heading level={1} size="display-md">
              {title}
            </Heading>
            {dated && (
              <Text variant="small" tone="secondary">
                Last updated {UPDATED}
              </Text>
            )}
          </Stack>
          {draft && (
            <Callout tone="caution" title="Draft">
              This is a starting template, not legal advice. Have it reviewed before sans launches publicly.
            </Callout>
          )}
          <div className="info-prose">
            <Prose>{children}</Prose>
          </div>
        </Stack>
      </Section>
    </>
  )
}

export function AboutPage() {
  return (
    <ArticlePage section="Guides" title="About sans">
      <p>
        sans is a companion for people who eat gluten-free, whether for coeliac disease, a sensitivity or by choice.
        It gathers recipes, groceries and places to eat, with a clear note on how each one handles gluten.
      </p>
      {site.sampleContent && (
        <>
          <h2>This is a prototype</h2>
          <p>
            The <strong>Denver places</strong> are real, but <strong>unverified</strong>: their details come from public
            listings, reviews and press, and haven’t yet been confirmed with each place. Each one lists its sources.
            Always check with the place before you eat there.
          </p>
          <p>
            The products, brands, recipes, reviews and testimonials are <strong>sample content</strong> written to show
            how the app will work. They are not real recommendations.
          </p>
        </>
      )}
      <h2>Not medical advice</h2>
      <p>
        sans shares general information to help you plan. It is not medical advice and doesn’t replace guidance from
        your doctor or dietitian.
      </p>
      <p>
        Kitchens, suppliers and recipes change without notice. Even a place marked 100% gluten-free can make mistakes.
        Always read the label, and tell staff you need gluten-free food every time you order. If you have coeliac
        disease or a serious reaction to gluten, you are the best judge of what’s safe for you.
      </p>
      <h2>How we describe places</h2>
      <ul>
        <li>
          <strong>100% gluten-free:</strong> the whole kitchen is gluten-free.
        </li>
        <li>
          <strong>Separate GF menu:</strong> a dedicated menu with extra precautions in a shared kitchen.
        </li>
        <li>
          <strong>GF options:</strong> some dishes are gluten-free as made; cross-contact is possible.
        </li>
      </ul>
      <p>
        A place marked <strong>unverified</strong> hasn’t been confirmed with the place yet. Once it has, it shows when
        its details were last checked.
      </p>
    </ArticlePage>
  )
}

export function PrivacyPage() {
  return (
    <ArticlePage section="About" title="Privacy" dated draft>
      <p>
        sans doesn’t ask you for an account, and it doesn’t collect, store or sell personal information. There are no
        analytics, advertising trackers or cookies.
      </p>
      <h2>Your location</h2>
      <p>
        If you tap <strong>Near me</strong> on the Places page, your browser asks whether to share your location. If you
        agree, sans uses it on your device to sort places by distance and show you on the map. It isn’t stored or sent
        anywhere, and it’s forgotten when you leave the page.
      </p>
      <h2>Your preferences</h2>
      <p>
        What you choose in <strong>Your preferences</strong> (your city, why you eat gluten-free, what else you avoid
        and how long you’ve been gluten-free) is saved in this browser only, to tailor what sans shows you. It isn’t
        sent anywhere. Clearing your browser’s site data removes it.
      </p>
      <h2>What other services see</h2>
      <p>
        Photos are loaded from Unsplash, map tiles from CARTO (using OpenStreetMap data), and the site is hosted on
        GitHub Pages. Like any website, those services receive your IP address and browser details when your device
        requests a page, image or map tile, under their own privacy policies. They don’t receive your location.
      </p>
      <h2>Changes</h2>
      <p>
        If sans adds accounts, reviews or analytics, this page will be updated first to explain what is collected and
        why.
      </p>
    </ArticlePage>
  )
}

export function TermsPage() {
  return (
    <ArticlePage section="About" title="Terms of use" dated draft>
      <p>By using sans you agree to these terms.</p>
      <h2>Information only</h2>
      <p>
        Content in sans is provided for general information, as is, without warranty. We work to keep it accurate,
        but places, products and recipes change, and we can’t guarantee that any food is free of gluten.
      </p>
      <h2>Your responsibility</h2>
      <p>
        You are responsible for checking labels, asking staff and deciding what is safe for you to eat. sans is not
        liable for any reaction, illness or loss arising from use of the information it contains.
      </p>
      <h2>Content and trademarks</h2>
      <p>
        Brand names and places belong to their owners. Photographs are credited on the photo credits page and used
        under their licences.
      </p>
    </ArticlePage>
  )
}

export function CreditsPage() {
  return (
    <ArticlePage section="About" title="Photo credits">
      <p>
        Photographs in sans come from <a href="https://unsplash.com">Unsplash</a> and are used under the{' '}
        <a href="https://unsplash.com/license">Unsplash License</a>. Thank you to the photographers who share their
        work there.
      </p>
      <p>
        Photos on Denver places are illustrative: they don’t show the business itself unless the place has given us
        its own.
      </p>
      <p>
        Icons are from Heroicons, under the MIT License, and Lucide, under
        the ISC License. Maps use Leaflet, with map data © OpenStreetMap contributors and tiles © CARTO.
      </p>
    </ArticlePage>
  )
}
