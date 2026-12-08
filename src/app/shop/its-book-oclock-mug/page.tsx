import type { Metadata } from 'next';
import Link from 'next/link';
import ToteGallery from '@/components/ToteGallery';
import ToteCheckout from '@/components/ToteCheckout';
import { BOOK_OCLOCK_MUG_PRODUCT, checkoutReady } from '@/lib/shop';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'It’s Book O’Clock Mug',
  description: 'Glossy white 11oz ceramic mug. Dishwasher and microwave safe. £12.99 including UK tracked delivery.',
  alternates: { canonical: '/shop/its-book-oclock-mug' },
  openGraph: { title: 'It’s Book O’Clock Mug', url: '/shop/its-book-oclock-mug', images: [{ url: '/shop/book-oclock-mug-model.webp', width: 1254, height: 1254, alt: 'It’s Book O’Clock white ceramic mug' }] },
};

export default function MugPage() {
  return <main id="main-content" className="page-width page-section">
    <nav aria-label="Breadcrumb" className="shop-breadcrumb"><Link href="/shop">Shop</Link><span aria-hidden="true">/</span><span>It’s Book O’Clock mug</span></nav>
    <div className="tote-detail">
      <ToteGallery photos={[
        { src: '/shop/book-oclock-mug-model.webp', label: 'The mug', alt: 'It’s Book O’Clock white ceramic mug', width: 1254, height: 1254 },
        { src: '/shop/book-oclock-mug-detail.webp', label: 'Artwork close-up', alt: 'It’s Book O’Clock mug artwork', width: 1254, height: 1254 },
      ]}/>
      <section className="tote-copy" aria-labelledby="product-heading">
        <p className="eyebrow">The bookish mug</p>
        <h1 id="product-heading">It’s Book O’Clock</h1>
        <p className="shop-product-type">Glossy white ceramic · 11oz</p>
        <p>Put the kettle on. The next chapter can’t wait.</p>
        <p>An open book with rose-pink pages, a deep plum cover, and a sweeping magenta ribbon. The design is printed on both sides.</p>
        <ToteCheckout enabled={checkoutReady(BOOK_OCLOCK_MUG_PRODUCT.slug)} productSlug={BOOK_OCLOCK_MUG_PRODUCT.slug} colour="white"/>
        <details className="content-notes" open><summary>The mug</summary><ul><li>11oz glossy white ceramic.</li><li>Dishwasher and microwave safe.</li><li>97 mm tall and 82 mm in diameter.</li></ul></details>
        <details className="content-notes"><summary>Colour &amp; delivery</summary><p className="muted">£12.99 including UK tracked delivery. Made to order in 3 to 5 working days, plus delivery. International delivery is calculated in the basket.</p></details>
        <Link href="/shop" className="text-link">More bookish temptations <span aria-hidden="true">→</span></Link>
      </section>
    </div>
  </main>;
}
