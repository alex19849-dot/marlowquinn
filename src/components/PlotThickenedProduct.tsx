import Link from 'next/link';
import ToteGallery from './ToteGallery';
import ToteCheckout from './ToteCheckout';
import { PLOT_THICKENED_PRODUCT, productSizes } from '@/lib/shop';

const product = PLOT_THICKENED_PRODUCT;
const measurements = [
  {name: 'Half chest', values: [47.5, 49.5, 53.5, 56.5, 59.5, 63.5, 67.5]},
  {name: 'Body length', values: [65, 69, 73, 75, 77, 79, 81]},
  {name: 'Sleeve length', values: [21, 22.5, 24, 24.5, 25, 25.5, 26]},
];

export default function PlotThickenedProduct({enabled}: {enabled: boolean}) {
  return <main id="main-content" className="page-width page-section">
    <nav aria-label="Breadcrumb" className="shop-breadcrumb">
      <Link href="/shop">Shop</Link><span aria-hidden="true">/</span><span>{product.name}</span>
    </nav>
    <div className="tote-detail">
      <ToteGallery photos={[
        {src:'/shop/plot-thickened-shirt-detail.webp', label:'Full T-shirt', alt:'Black straight-cut unisex T-shirt on purple linen', width:1122, height:1402},
        {src:'/shop/plot-thickened-shirt-close-up.webp', label:'Print close-up', alt:'Ivory lettering and a magenta paperback-style portrait on black cotton', width:700, height:875},
      ]}/>
      <section className="tote-copy" aria-labelledby="product-heading">
        <h1 id="product-heading">{product.name}</h1>
        <p className="shop-product-type">Black unisex T-shirt · XS to 3XL</p>
        <p>A cheeky nod to the paperback you’d turn face down when someone walks in. A magenta portrait, distressed ivory lettering and worn cover border give the joke a vintage pulp-romance finish.</p>
        <p>Stanley/Stella Creator 2.0 medium unisex fit, in 180gsm organic cotton. Printed on the front with a plain black back.</p>
        <ToteCheckout enabled={enabled} productSlug={product.slug}/>
        <section id="size-guide" className="shirt-size-guide" aria-labelledby="size-guide-heading">
          <h2 id="size-guide-heading">Size guide</h2>
          <p>Compare these flat garment measurements with a tee you already like.</p>
          <div className="shirt-measurements-scroll" role="region" aria-label="Garment measurements in centimetres" tabIndex={0}>
            <table className="shirt-measurements">
              <caption>Garment measurements in centimetres</caption>
              <thead><tr><th scope="col">Measurement</th>{productSizes(product.slug).map(size => <th scope="col" key={size}>{size}</th>)}</tr></thead>
              <tbody>{measurements.map(({name,values}) => <tr key={name}><th scope="row">{name}</th>{values.map((value,index) => <td key={index}>{value}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </section>
        <details className="content-notes">
          <summary>Care &amp; delivery</summary>
          <p>Wash inside out at 30°C. Do not tumble dry or iron over the print. Printed to order, with UK tracked delivery included.</p>
          <p>Images are digital product mockups. Print colour and placement may vary slightly.</p>
          <Link href="/shop/delivery-and-returns" className="text-link">Delivery &amp; returns</Link>
        </details>
      </section>
    </div>
  </main>;
}
