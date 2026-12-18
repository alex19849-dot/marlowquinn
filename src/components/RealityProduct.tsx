import Link from 'next/link';
import ToteGallery from './ToteGallery';
import ToteCheckout from './ToteCheckout';
import { BOOKVOYAGER_PRODUCTS, REALITY_PRODUCTS, productSizes } from '@/lib/shop';
export default function RealityProduct({slug,enabled}:{slug:string;enabled:boolean}) {
 const bookvoyager = BOOKVOYAGER_PRODUCTS.some(item => item.slug === slug);
 const collection = bookvoyager ? BOOKVOYAGER_PRODUCTS : REALITY_PRODUCTS;
 const product = collection.find(item => item.slug === slug)!;
 const hoodie=product.kind==='hoodie', shirt=product.kind==='shirt';
 const type=hoodie?'hoodie':shirt?'T-shirt':'tote';
 const rows=hoodie ? [
  {name:'Half chest',values:[49,51,56,61,65,69]}, {name:'Body length',values:[64,67,70,73,76,79]}, {name:'Sleeve length',values:[57.5,59,60.5,62,63.5,65]},
 ] : [{name:'Body length',values:[59,62,64,66,68,70,72]}, {name:'Half chest',values:[41.5,44.5,47.5,50.5,53.5,57.5,61.5]}, {name:'Sleeve length',values:[17,17.5,18,18.5,19,20,20.5]}];
 return <main id="main-content" className="page-width page-section">
  <nav aria-label="Breadcrumb" className="shop-breadcrumb"><Link href="/shop">Shop</Link><span aria-hidden="true">/</span><span>{bookvoyager ? product.name : 'Reality Away'} {type}</span></nav>
  <div className="tote-detail"><ToteGallery photos={[
   {src:`/shop/${product.imagePrefix}-${bookvoyager ? 'detail' : 'editorial'}.webp`,label:bookvoyager ? 'Full product' : 'Styled view',alt:bookvoyager ? `Black Bookvoyager ${type} on plum linen` : `Black ${type} with A book a day keeps reality away lettering, an open book, magenta smoke and feathers`,width:1254,height:1254},
   {src:`/shop/${product.imagePrefix}-${bookvoyager ? 'close-up' : 'detail'}.webp`,label:'Print close-up',alt:bookvoyager ? `Close-up of the Bookvoyager print on the black ${type}` : `Close-up of the Reality Away book and feather print on the black ${type}`,width:1254,height:1254},
  ]}/><section className="tote-copy" aria-labelledby="product-heading">
   <p className="eyebrow">Bookish things · A little escape</p><h1 id="product-heading">{bookvoyager ? 'Bookvoyager' : <>A book a day<br/><em>keeps reality away.</em></>}</h1>
   <p className="shop-product-type">{hoodie?'Classic unisex hoodie · XS to 2XL':shirt?'Women’s fitted T-shirt · XS to 3XL':'Organic cotton tote · One size'}</p>
   <p>{bookvoyager ? 'A person who travels through different worlds and times by reading books.' : 'Reality can wait. Your next chapter is calling.'}</p>
   <p>{bookvoyager ? 'Antique ruins rise from one page of the open book while a magenta river winds through the other. Ivory dictionary lettering sits above the illustration.' : 'An open book with detailed pages and a feather-embossed cover, with ivory lettering rising through magenta and violet smoke. Iridescent feathers and fine stardust bring a little dark magic to your reading habit.'}</p>
   <div className="tote-colour"><span className="tote-swatch" aria-hidden="true"/><span>Colour: <strong>Black</strong></span></div>
   <ToteCheckout enabled={enabled} productSlug={slug}/>
   <details className="content-notes" open><summary>The {type}</summary>{hoodie?<ul><li>AWDIS College Hoodie.</li><li>80% ringspun cotton, 20% polyester, 280gsm.</li><li>Classic unisex fit with drop shoulders.</li><li>Soft cotton face and brushed cotton inner.</li><li>Kangaroo pouch pocket, ribbed cuffs and hem.</li><li>Twin-needle stitching and WRAP-certified production.</li></ul>:shirt?<ul><li>Stanley/Stella Stella Expresser 2.0, women’s fitted cut.</li><li>100% organic ring-spun combed cotton, fabric-washed single jersey.</li><li>Lightweight 155gsm fabric.</li><li>Set-in sleeves, 1×1 rib collar and self-fabric back neck tape.</li><li>Narrow twin-needle stitching at sleeve cuffs and hem.</li></ul>:<ul><li>Stanley/Stella Light Tote Bag.</li><li>100% organic ring-spun combed cotton, 160gsm plain weave.</li><li>Double-folded top edge for strength.</li><li>Long handles with reinforced cross stitching.</li></ul>}</details>
   <details className="content-notes"><summary>The print</summary><p className="muted">Front print only, with a plain black back. {hoodie?'Approximately 22cm wide, centred above the pocket.':shirt?'Printed within 26 × 30cm, keeping the artwork in proportion.':'Approximately 22cm wide, keeping the artwork in proportion.'} These are AI-assisted digital product mockups. Actual print colour, finish and placement may vary slightly.</p></details>
   {hoodie||shirt?<section id="size-guide" className="shirt-size-guide" aria-labelledby="size-guide-heading"><h2 id="size-guide-heading">Size guide</h2><p>{hoodie?'Classic unisex fit, XS to 2XL.':'Women’s fitted cut, XS to 3XL.'} Compare with a garment you already like, laid flat.</p><div className="shirt-measurements-scroll" role="region" aria-label="Garment measurements in centimetres" tabIndex={0}><table className="shirt-measurements"><caption>Garment measurements in centimetres</caption><thead><tr><th scope="col">Measurement</th>{productSizes(slug).map(size=><th scope="col" key={size}>{size}</th>)}</tr></thead><tbody>{rows.map(row=><tr key={row.name}><th scope="row">{row.name}</th>{row.values.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody></table></div><p className="fine-print">Half chest is measured flat, not around the body. Measurements are approximate and for guidance.</p></section>:<details className="content-notes"><summary>Size & fit</summary><dl className="tote-measurements"><div><dt>Width</dt><dd>37cm</dd></div><div><dt>Height</dt><dd>42cm</dd></div><div><dt>Handle length</dt><dd>65cm</dd></div></dl></details>}
   <details className="content-notes"><summary>Care & delivery</summary>{(hoodie||shirt)&&<p className="muted">Wash at 30°C. Do not tumble dry or iron the print.</p>}<p className="muted">£{(product.pricePence/100).toFixed(2)}, including UK tracked delivery. Printed to order in 3 to 5 working days, plus delivery. {hoodie?'UK delivery only for this hoodie.':'International delivery is calculated in your basket.'}</p><Link href="/shop/delivery-and-returns" className="text-link">Delivery & returns</Link></details>
   <p>Complete the collection: {collection.filter(p=>p.slug!==slug).map((p,i)=><span key={p.slug}>{i>0?' · ':''}<Link className="text-link" href={'/shop/'+p.slug}>{p.kind==='shirt'?'T-shirt':p.kind==='hoodie'?'Hoodie':'Tote'}</Link></span>)}</p>
  </section></div>
 </main>;
}
