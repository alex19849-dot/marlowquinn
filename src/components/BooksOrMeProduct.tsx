import Link from 'next/link';
import ToteCheckout from './ToteCheckout';
import ToteGallery from './ToteGallery';
import { BOOKS_OR_ME_PRODUCTS, SHIRT_SIZES, checkoutReady } from '@/lib/shop';

const measurements = [
  { name: 'Body length', values: [59, 62, 64, 66, 68, 70, 72] },
  { name: 'Half chest', values: [41.5, 44.5, 47.5, 50.5, 53.5, 57.5, 61.5] },
  { name: 'Sleeve length', values: [17, 17.5, 18, 18.5, 19, 20, 20.5] },
];

export default function BooksOrMeProduct({ product }: { product: typeof BOOKS_OR_ME_PRODUCTS[number] }) {
  const shirt = product.kind === 'shirt';
  const type = shirt ? 'T-shirt' : 'tote bag';
  const matchingProduct = BOOKS_OR_ME_PRODUCTS[shirt ? 1 : 0];

  return <main id="main-content" className="page-width page-section">
    <nav aria-label="Breadcrumb" className="shop-breadcrumb">
      <Link href="/shop">Shop</Link><span aria-hidden="true">/</span><span>Books or Me {type}</span>
    </nav>
    <div className="tote-detail">
      <ToteGallery photos={[
        { src: '/shop/' + product.imagePrefix + '-detail.webp', label: 'Product view', alt: 'Black Books or Me ' + type + ' with ivory lettering, magenta roses and antique books', width: 1254, height: 1254 },
        { src: '/shop/books-or-me-print-detail.webp', label: 'Print close-up', alt: 'Books or Me lettering and antique books surrounded by magenta roses and decorative corners', width: 1254, height: 1254 },
      ]}/>
      <section className="tote-copy" aria-labelledby="product-heading">
        <h1 id="product-heading">Books <em>or</em> Me</h1>
        <p className="shop-product-type">{shirt ? 'Women’s fitted T-shirt · XS to 3XL' : 'Organic cotton tote · One size'}</p>
        <p>“He said: Books or me. I sometimes remember him when I’m buying new books.” Magenta roses, antique books and ornate corners frame the print on black organic cotton.</p>
        <div className="tote-colour"><span className="tote-swatch" aria-hidden="true"/><span>Colour: <strong>Black</strong></span></div>
        <ToteCheckout enabled={checkoutReady(product.slug)} productSlug={product.slug}/>
        <details className="content-notes" open>
          <summary>The {type}</summary>
          {shirt ? <p>Stanley/Stella Stella Expresser 2.0 with a women’s fitted cut. Made from 155 gsm organic ring-spun combed cotton. Front print up to 26 × 30 cm.</p> :
            <p>Stanley/Stella Light Tote Bag in 160 gsm organic cotton. Measures approximately 37 × 42 cm with 65 cm reinforced handles. Front print approximately 22 cm wide.</p>}
        </details>
        {shirt && <section id="size-guide" className="shirt-size-guide" aria-labelledby="size-guide-heading">
          <h2 id="size-guide-heading">Size guide</h2>
          <p>Compare these measurements to a fitted T-shirt you already own, laid flat.</p>
          <div className="shirt-measurements-scroll" role="region" aria-label="T-shirt measurements in centimetres" tabIndex={0}>
            <table className="shirt-measurements">
              <caption>Garment measurements in centimetres</caption>
              <thead><tr><th scope="col">Measurement</th>{SHIRT_SIZES.map(size => <th scope="col" key={size}>{size}</th>)}</tr></thead>
              <tbody>{measurements.map(row => <tr key={row.name}><th scope="row">{row.name}</th>{row.values.map((value, index) => <td key={SHIRT_SIZES[index]}>{value}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="fine-print">Half chest is the width from armpit to armpit. Measurements are approximate.</p>
        </section>}
        <details className="content-notes">
          <summary>{shirt ? 'Care & delivery' : 'Delivery'}</summary>
          {shirt && <p className="muted">Wash at 30°C. Avoid tumble drying and ironing the print.</p>}
          <p className="muted">£{(product.pricePence / 100).toFixed(2)} with UK tracked delivery included. Made to order in 3 to 5 working days, plus delivery. International delivery is calculated in your basket.</p>
        </details>
        <Link href={'/shop/' + matchingProduct.slug} className="text-link">View the matching {shirt ? 'tote bag' : 'T-shirt'} <span aria-hidden="true">→</span></Link>
      </section>
    </div>
  </main>;
}
