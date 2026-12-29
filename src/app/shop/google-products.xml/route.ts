import { SHOP_PRODUCTS, SHOP_URL, checkoutReady, productSizes, productImagePrefix, isUnisexShirt } from '@/lib/shop';
export const dynamic = 'force-dynamic';
const escapeXml = (value: string) => value.replace(/[<>&"']/g, char => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[char]!));
const tag = (name: string, value: string) => `<g:${name}>${escapeXml(value)}</g:${name}>`;
export async function GET() {
  const types = { shirt: 'T-Shirt', hoodie: 'Hoodie', tote: 'Tote Bag', mug: 'Mug' };
  const descriptions = {
    shirt: 'Black women’s fitted T-shirt in 100% organic cotton, 155gsm. Bookish print. Made to order in 3 to 5 working days. UK tracked delivery included.',
    hoodie: 'Black classic unisex AWDIS College Hoodie, 80% ringspun cotton and 20% polyester, 280gsm. Bookish print. Made to order in 3 to 5 working days. UK tracked delivery included.',
    tote: 'Black organic cotton tote bag, 160gsm, 37 x 42cm with 65cm reinforced handles. Bookish print. Made to order in 3 to 5 working days. UK tracked delivery included.',
    mug: 'Glossy white 11oz ceramic mug, 97mm tall and 82mm diameter. Bookish print. Dishwasher and microwave safe. Made to order in 3 to 5 working days. UK tracked delivery included.',
  };
  const items = SHOP_PRODUCTS.flatMap(product => {
    const unisexShirt = isUnisexShirt(product.slug);
    const sizes = productSizes(product.slug);
    return (sizes.length ? sizes : ['']).map(size => {
      const colour = product.kind === 'mug' ? 'white' : 'black';
      const link = `${SHOP_URL}/shop/${product.slug}${size ? '?size=' + encodeURIComponent(size) : ''}`;
      return '<item>' + [
        tag('id', product.slug + (size ? '-' + size : '')),
        tag('title', `${product.name} ${unisexShirt ? "Unisex T-Shirt" : types[product.kind]}${size ? ' - ' + size : ''}`),
        tag('description', `${product.name}. ${unisexShirt ? "Black unisex Stanley/Stella Creator 2.0 T-shirt, 180gsm organic cotton, with an ivory and magenta vintage paperback print. Made to order, UK tracked delivery included." : descriptions[product.kind]}`),
        tag('link', link), tag('image_link', `${SHOP_URL}/shop/${productImagePrefix(product.slug, colour)}-${['literary-moth-hoodie', 'good-manners-shirt', 'filthy-bookshelf', 'rainbow-plot-mug'].includes(product.imagePrefix) ? 'editorial' : product.kind === 'mug' ? 'model' : 'detail'}.webp`),
        ...(['literary-moth-hoodie', 'good-manners-shirt', 'filthy-bookshelf'].includes(product.imagePrefix)
          ? [tag('additional_image_link', `${SHOP_URL}/shop/${product.imagePrefix}-detail.webp`)] : []),
        tag('price', (product.pricePence / 100).toFixed(2) + ' GBP'),
        tag('availability', checkoutReady(product.slug) ? 'in_stock' : 'out_of_stock'),
        tag('condition', 'new'), tag('brand', 'Marlow Quinn'), tag('identifier_exists', 'no'), tag('color', colour),
        tag('product_type', 'Bookish gifts > ' + types[product.kind]),
        ...(size ? [tag('item_group_id', product.slug), tag('size', size), tag('size_system', 'UK'), tag('gender', product.kind === 'shirt' && !unisexShirt ? 'female' : 'unisex'), tag('age_group', 'adult')] : []),
        '<g:shipping>' + tag('country', 'GB') + tag('price', '0.00 GBP') + '</g:shipping>',
      ].join('') + '</item>';
    });
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>Marlow Quinn UK shop</title><link>${SHOP_URL}/shop</link><description>Bookish gifts with UK tracked delivery included.</description>${items.join('')}</channel></rss>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300, s-maxage=300' } });
}
