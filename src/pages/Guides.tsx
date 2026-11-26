import { ArticlePage } from './Info'

/*
 * Short reference pages: the gluten-free basics sans leans on everywhere
 * else, and how sans itself works. General information, not medical advice.
 */

export function StartPage() {
  return (
    <ArticlePage section="Getting started" title="How sans works">
      <p>
        sans is a companion for eating gluten-free, whether for coeliac disease, a sensitivity or by choice. It has
        three sections, and every entry carries a plain note on how it handles gluten.
      </p>
      <h2>The sections</h2>
      <ul>
        <li>
          <strong>Recipes</strong> are gluten-free as written, with the ingredients and steps. Filter them by course,
          by time, or by what else you avoid.
        </li>
        <li>
          <strong>Products</strong> are groceries worth knowing about, with a note on whether each one carries a
          certification mark.
        </li>
        <li>
          <strong>Places</strong> are restaurants, cafés, bakeries and markets, starting with Denver. Each one says
          whether the kitchen is fully gluten-free, has a separate menu, or offers some dishes.{' '}
          <a href="#/guides/places">How we describe places</a> explains the three levels.
        </li>
      </ul>
      <h2>Your preferences</h2>
      <p>
        Open <strong>Your preferences</strong> from the top bar to say why you eat gluten-free and what else you
        avoid. Recipes and products then start filtered to match, and places with a shared kitchen carry a warning
        if you have coeliac disease. Your choices stay on this device.
      </p>
      <h2>Search</h2>
      <p>
        Search covers everything at once: a dish, a brand, a neighbourhood or a place. Open it from the top bar.
      </p>
      <h2>A prototype, for now</h2>
      <p>
        The Denver places come from public listings and press and are marked unverified until we have confirmed them
        with each place. Products, recipes and reviews are sample content. See <a href="#/about">About sans</a>.
      </p>
    </ArticlePage>
  )
}

export function LabelsGuide() {
  return (
    <ArticlePage section="Guides" title="Reading labels">
      <p>
        Wheat is the obvious ingredient to look for, but gluten comes from barley and rye too, and it hides under
        other names. Read the whole ingredient list, not just the allergen line.
      </p>
      <h2>Ingredients that contain gluten</h2>
      <ul>
        <li>Wheat, including spelt, durum, semolina, farro, einkorn, kamut and bulgur</li>
        <li>Barley, and malt made from it: malt extract, malt flavouring, malt vinegar</li>
        <li>Rye and triticale</li>
        <li>Brewer’s yeast, which is usually a by-product of beer</li>
      </ul>
      <h2>Ingredients that need a second look</h2>
      <ul>
        <li>Oats, which are gluten-free in themselves but often grown and milled alongside wheat. Look for oats labelled gluten-free.</li>
        <li>Soy sauce, which is usually brewed with wheat. Tamari is often made without it.</li>
        <li>Starch, dextrin and “natural flavouring”, which can come from wheat. In the US, wheat must be named if it is the source.</li>
      </ul>
      <h2>What “gluten-free” means on a US label</h2>
      <p>
        A product labelled gluten-free in the US must contain less than 20 parts per million of gluten. That is a
        manufacturer’s claim; a <a href="#/guides/certification">certification mark</a> means a third party has
        tested it as well.
      </p>
      <h2>“May contain” statements</h2>
      <p>
        Advisory statements such as “made in a facility that also processes wheat” are voluntary and unregulated. They
        tell you about the factory, not the product. If traces matter to you, treat them as a reason to look for a
        certified alternative.
      </p>
    </ArticlePage>
  )
}

export function CrossContactGuide() {
  return (
    <ArticlePage section="Guides" title="Cross-contact">
      <p>
        Cross-contact is gluten reaching food that contains none of its own: a gluten-free dish fried in the oil used
        for breaded chicken, or bread toasted where other bread was. For most people with coeliac disease it matters
        as much as the ingredients.
      </p>
      <h2>Where it happens in a kitchen</h2>
      <ul>
        <li>Shared fryers, the most common source in restaurants</li>
        <li>Shared pasta water and pizza ovens</li>
        <li>Toasters, grills and flat-tops used for bread and buns</li>
        <li>Flour in the air of a bakery, which settles on everything</li>
        <li>Shared cutting boards, tongs and sauce pots</li>
      </ul>
      <h2>What to ask</h2>
      <p>
        Say that you need the food to be gluten-free, not that you would prefer it. Then ask the specific question:
        does the fryer only cook gluten-free food, is the pasta cooked in separate water, can the bread be toasted on
        foil or in a clean pan. A kitchen that handles this well will have ready answers.
      </p>
      <h2>How sans records it</h2>
      <p>
        Each place lists the precautions it reports, such as a dedicated fryer or separate prep, and the ones to ask
        about. A place marked 100% gluten-free has no gluten in the kitchen at all, which removes the question. See{' '}
        <a href="#/guides/places">How we describe places</a>.
      </p>
    </ArticlePage>
  )
}

export function CertificationGuide() {
  return (
    <ArticlePage section="Guides" title="Certification marks">
      <p>
        A certification mark means an independent organisation has checked the product and the factory that makes it,
        rather than taking the manufacturer’s word. Certified products are tested to a stricter limit than the law
        requires.
      </p>
      <h2>Marks you will see in the US</h2>
      <ul>
        <li>
          <strong>GFCO</strong> (Gluten-Free Certification Organization) certifies to 10 parts per million and
          inspects facilities each year. Its mark is a circled “GF”.
        </li>
        <li>
          <strong>NSF</strong> certifies to 15 parts per million, with facility audits.
        </li>
        <li>
          <strong>Certified Gluten-Free</strong> from the Gluten Intolerance Group appears alongside the GFCO mark.
        </li>
      </ul>
      <h2>Certified or labelled</h2>
      <p>
        A plain “gluten-free” label is a legal claim that the product is under 20 parts per million. Certification
        adds testing and inspection on top. In sans, products that carry a mark show <strong>Certified</strong>; the
        rest are gluten-free by label only, which is often fine, but worth knowing.
      </p>
    </ArticlePage>
  )
}

export function PlacesGuide() {
  return (
    <ArticlePage section="Guides" title="How we describe places">
      <p>Every place in sans is marked at one of three levels, so you can tell at a glance what to expect.</p>
      <ul>
        <li>
          <strong>100% gluten-free:</strong> the whole kitchen is gluten-free. No shared equipment, no cross-contact to
          ask about.
        </li>
        <li>
          <strong>Separate GF menu:</strong> a dedicated gluten-free menu with extra precautions, in a kitchen that also
          cooks with gluten. Ask how dishes are kept apart.
        </li>
        <li>
          <strong>GF options:</strong> some dishes are gluten-free as made, in a shared kitchen with no special
          precautions reported. Cross-contact is possible.
        </li>
      </ul>
      <h2>Precautions</h2>
      <p>
        Each place also lists the specific precautions it reports, such as a dedicated fryer, separate pasta water or
        trained staff, and anything you should still ask about. The <a href="#/guides/cross-contact">cross-contact</a>{' '}
        guide explains why each one matters.
      </p>
      <h2>Verified and unverified</h2>
      <p>
        A place marked <strong>unverified</strong> was gathered from public listings, reviews and press and has not
        yet been confirmed with the place itself. Its sources are listed on its page. Once we have confirmed the
        details directly, the mark comes off and the page shows when they were last checked.
      </p>
    </ArticlePage>
  )
}
