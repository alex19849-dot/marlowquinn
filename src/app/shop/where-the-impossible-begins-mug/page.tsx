import type { Metadata } from 'next';
import Link from 'next/link';
import ToteGallery from '@/components/ToteGallery';
import ToteCheckout from '@/components/ToteCheckout';
import { IMPOSSIBLE_MUG_PRODUCT, checkoutReady } from '@/lib/shop';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Where the Impossible Begins Mug',
  description: 'Glossy white 11oz ceramic mug. Dishwasher and microwave safe. £12.99 including UK tracked delivery.',
  alternates: { canonical: '/shop/where-the-impossible-begins-mug' },
  openGraph: { title: 'Where the Impossible Begins Mug', url: '/shop/where-the-impossible-begins-mug', images: [{ url: '/shop/impossible-begins-mug-model.webp', width: 1254, height: 1254, alt: 'Where the Impossible Begins white ceramic mug' }] },
};

export default function MugPage() {
  return <main id="main-content" className="page-width page-section">
    <nav aria-label="Breadcrumb" className="shop-breadcrumb"><Link href="/shop">Shop</Link><span aria-hidden="true">/</span><span>Where the Impossible Begins mug</span></nav>
    <div className="tote-detail">
      <ToteGallery photos={[
        { src: '/shop/impossible-begins-mug-model.webp', label: 'The mug', alt: 'Where the Impossible Begins white ceramic mug', width: 1254, height: 1254 },
        { src: '/shop/impossible-begins-mug-detail.webp', label: 'Artwork close-up', alt: 'Where the Impossible Begins mug artwork', width: 1983, height: 793 },
      ]}/>
      <section className="tote-copy" aria-labelledby="product-heading">
        <p className="eyebrow">The bookish mug</p>
        <h1 id="product-heading">Where the Impossible Begins</h1>
        <p className="shop-product-type">Glossy white ceramic · 11oz</p>
        <p>“Let reality keep its rules. I belong where the impossible begins.”</p>
        <p>A full-wrap print with an open book, a shadowy library and a woodland scene lit by magenta magic.</p>
        <ToteCheckout enabled={checkoutReady(IMPOSSIBLE_MUG_PRODUCT.slug)} productSlug={IMPOSSIBLE_MUG_PRODUCT.slug} colour="white"/>
        <details className="content-notes" open><summary>The mug</summary><ul><li>11oz glossy white ceramic.</li><li>Dishwasher and microwave safe.</li><li>97 mm tall and 82 mm in diameter.</li></ul></details>
        <details className="content-notes"><summary>Colour &amp; delivery</summary><p className="muted">£12.99 including UK tracked delivery. Made to order in 3 to 5 working days, plus delivery. International delivery is calculated in the basket.</p></details>
        <Link href="/shop" className="text-link">More bookish temptations <span aria-hidden="true">→</span></Link>
      </section>
    </div>
  </main>;
}
