export const TOTE_SLUG = 'good-manners-filthy-bookshelf';
export const FICTIONAL_MEN_SLUG = 'easily-distracted-by-fictional-men';
export const SHIRT_SLUG = 'good-manners-filthy-bookshelf-t-shirt';
export const FICTIONAL_SHIRT_SLUG = 'easily-distracted-by-fictional-men-t-shirt';
export const SHIRT_SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'] as const;
export const HOODIE_SLUG = 'good-books-bad-intentions-hoodie';
export const HOODIE_SIZES = ['XS', 'S', 'M', 'L', 'XL', '2XL'] as const;
export const HOODIE_PRODUCT = { slug: HOODIE_SLUG, name: 'Good Books. Bad Intentions.', priceEnv: 'STRIPE_MOTH_HOODIE_PRICE_ID', productEnv: 'STRIPE_MOTH_HOODIE_PRODUCT_ID', artEnv: 'INKTHREADABLE_MOTH_HOODIE_ART_URL', imagePrefix: 'literary-moth-hoodie', kind: 'hoodie', pricePence: 3999, usDutyPermille: 265 } as const;
export const BUTTERFLY_HOODIE_SLUG = 'beautiful-things-between-the-covers-hoodie';
export const BUTTERFLY_HOODIE_PRODUCT = { ...HOODIE_PRODUCT, slug: BUTTERFLY_HOODIE_SLUG, name: 'Beautiful Things Happen Between the Covers', priceEnv: 'STRIPE_BUTTERFLY_HOODIE_PRICE_ID', productEnv: 'STRIPE_BUTTERFLY_HOODIE_PRODUCT_ID', artEnv: 'INKTHREADABLE_BUTTERFLY_HOODIE_ART_URL', imagePrefix: 'butterfly-book-hoodie' } as const;
export const TOTE_PRODUCTS = [
  { slug: TOTE_SLUG, name: 'Good Manners. Filthy Bookshelf.', priceEnv: 'STRIPE_TOTE_PRICE_ID', productEnv: 'STRIPE_TOTE_PRODUCT_ID', artEnv: 'INKTHREADABLE_TOTE_ART_URL', imagePrefix: 'filthy-bookshelf', kind: 'tote', pricePence: 1999, usDutyPermille: 163 },
  { slug: FICTIONAL_MEN_SLUG, name: 'Easily Distracted by Fictional Men', priceEnv: 'STRIPE_FICTIONAL_MEN_PRICE_ID', productEnv: 'STRIPE_FICTIONAL_MEN_PRODUCT_ID', artEnv: 'INKTHREADABLE_FICTIONAL_MEN_ART_URL', imagePrefix: 'fictional-men', kind: 'tote', pricePence: 1999, usDutyPermille: 163 },
] as const;

export const SHIRT_PRODUCT = { slug: SHIRT_SLUG, name: 'Good Manners. Filthy Bookshelf.', priceEnv: 'STRIPE_GOOD_MANNERS_SHIRT_PRICE_ID', productEnv: 'STRIPE_GOOD_MANNERS_SHIRT_PRODUCT_ID', artEnv: 'INKTHREADABLE_TOTE_ART_URL', imagePrefix: 'good-manners-shirt', kind: 'shirt', pricePence: 2499, usDutyPermille: 265 } as const;
export const FICTIONAL_SHIRT_PRODUCT = { ...SHIRT_PRODUCT, slug: FICTIONAL_SHIRT_SLUG, name: 'Easily Distracted by Fictional Men', priceEnv: 'STRIPE_FICTIONAL_SHIRT_PRICE_ID', productEnv: 'STRIPE_FICTIONAL_SHIRT_PRODUCT_ID', artEnv: 'INKTHREADABLE_FICTIONAL_MEN_ART_URL', imagePrefix: 'fictional-men-shirt' } as const;
export const SPORTS_PRODUCTS = [
  { ...TOTE_PRODUCTS[0], slug: 'no-clean-thoughts-hockey-tote', name: 'Five Stars. No Clean Thoughts.', priceEnv: 'STRIPE_HOCKEY_TOTE_PRICE_ID', productEnv: 'STRIPE_HOCKEY_TOTE_PRODUCT_ID', artEnv: 'INKTHREADABLE_HOCKEY_ART_URL', imagePrefix: 'hockey-tote', sport: 'hockey' },
  { ...SHIRT_PRODUCT, slug: 'no-clean-thoughts-hockey-t-shirt', name: 'Five Stars. No Clean Thoughts.', priceEnv: 'STRIPE_HOCKEY_SHIRT_PRICE_ID', productEnv: 'STRIPE_HOCKEY_SHIRT_PRODUCT_ID', artEnv: 'INKTHREADABLE_HOCKEY_ART_URL', imagePrefix: 'hockey-shirt', sport: 'hockey' },
  { ...TOTE_PRODUCTS[0], slug: 'quarterbacks-thighs-football-tote', name: 'Here for the Plot. And the Quarterback’s Thighs.', priceEnv: 'STRIPE_FOOTBALL_TOTE_PRICE_ID', productEnv: 'STRIPE_FOOTBALL_TOTE_PRODUCT_ID', artEnv: 'INKTHREADABLE_FOOTBALL_ART_URL', imagePrefix: 'football-tote', sport: 'football' },
  { ...SHIRT_PRODUCT, slug: 'quarterbacks-thighs-football-t-shirt', name: 'Here for the Plot. And the Quarterback’s Thighs.', priceEnv: 'STRIPE_FOOTBALL_SHIRT_PRICE_ID', productEnv: 'STRIPE_FOOTBALL_SHIRT_PRODUCT_ID', artEnv: 'INKTHREADABLE_FOOTBALL_ART_URL', imagePrefix: 'football-shirt', sport: 'football' },
] as const;
export const LITERARY_PRODUCTS = [
  { ...TOTE_PRODUCTS[0], slug: 'beautiful-things-between-the-covers-tote', name: BUTTERFLY_HOODIE_PRODUCT.name, design: 'butterfly', priceEnv: 'STRIPE_BUTTERFLY_TOTE_PRICE_ID', productEnv: 'STRIPE_BUTTERFLY_TOTE_PRODUCT_ID', artEnv: BUTTERFLY_HOODIE_PRODUCT.artEnv, imagePrefix: 'photos/butterfly-book-tote' },
  { ...SHIRT_PRODUCT, slug: 'beautiful-things-between-the-covers-t-shirt', name: BUTTERFLY_HOODIE_PRODUCT.name, design: 'butterfly', priceEnv: 'STRIPE_BUTTERFLY_SHIRT_PRICE_ID', productEnv: 'STRIPE_BUTTERFLY_SHIRT_PRODUCT_ID', artEnv: BUTTERFLY_HOODIE_PRODUCT.artEnv, imagePrefix: 'photos/butterfly-book-shirt' },
  { ...TOTE_PRODUCTS[0], slug: 'good-books-bad-intentions-tote', name: HOODIE_PRODUCT.name, design: 'moth', priceEnv: 'STRIPE_MOTH_TOTE_PRICE_ID', productEnv: 'STRIPE_MOTH_TOTE_PRODUCT_ID', artEnv: HOODIE_PRODUCT.artEnv, imagePrefix: 'photos/literary-moth-tote' },
  { ...SHIRT_PRODUCT, slug: 'good-books-bad-intentions-t-shirt', name: HOODIE_PRODUCT.name, design: 'moth', priceEnv: 'STRIPE_MOTH_SHIRT_PRICE_ID', productEnv: 'STRIPE_MOTH_SHIRT_PRODUCT_ID', artEnv: HOODIE_PRODUCT.artEnv, imagePrefix: 'photos/literary-moth-shirt' },
] as const;
export const MUG_PRODUCT = { slug: 'sweet-romance-filthy-chapters-mug', name: 'Sweet Romance. Filthy Chapters.', priceEnv: 'STRIPE_ROMANCE_MUG_PRICE_ID', productEnv: 'STRIPE_ROMANCE_MUG_PRODUCT_ID', artEnv: 'INKTHREADABLE_ROMANCE_MUG_ART_URL', imagePrefix: 'sweet-romance-mug', kind: 'mug', pricePence: 1299, usDutyPermille: 185 } as const;
export const PLOT_MUG_PRODUCT = { ...MUG_PRODUCT, slug: 'came-for-the-plot-stayed-for-the-men-mug', name: 'I Came for the Plot. Stayed for the Men.', priceEnv: 'STRIPE_PLOT_MUG_PRICE_ID', productEnv: 'STRIPE_PLOT_MUG_PRODUCT_ID', artEnv: 'INKTHREADABLE_PLOT_MUG_ART_URL', imagePrefix: 'rainbow-plot-mug' } as const;
export const VAMPIRE_TOTE_PRODUCT = { ...TOTE_PRODUCTS[0], slug: 'my-book-boyfriend-bites-tote', name: 'My Book Boyfriend Bites.', priceEnv: 'STRIPE_VAMPIRE_TOTE_PRICE_ID', productEnv: 'STRIPE_VAMPIRE_TOTE_PRODUCT_ID', artEnv: 'INKTHREADABLE_VAMPIRE_TOTE_ART_URL', imagePrefix: 'vampire-boyfriend-tote' } as const;
export const ORD_MUG_PRODUCT = { ...MUG_PRODUCT, slug: 'obsessive-reading-disorder-mug', name: "I've Got O.R.D.", priceEnv: 'STRIPE_ORD_MUG_PRICE_ID', productEnv: 'STRIPE_ORD_MUG_PRODUCT_ID', artEnv: 'INKTHREADABLE_ORD_MUG_ART_URL', imagePrefix: 'photos/ord-mug' } as const;

export const IMPOSSIBLE_MUG_PRODUCT = { ...MUG_PRODUCT, slug: 'where-the-impossible-begins-mug', name: 'Where the Impossible Begins', priceEnv: 'STRIPE_IMPOSSIBLE_MUG_PRICE_ID', productEnv: 'STRIPE_IMPOSSIBLE_MUG_PRODUCT_ID', artEnv: 'INKTHREADABLE_IMPOSSIBLE_MUG_ART_URL', imagePrefix: 'impossible-begins-mug' } as const;
export const BOOK_OCLOCK_MUG_PRODUCT = { ...MUG_PRODUCT, slug: 'its-book-oclock-mug', name: 'It’s Book O’Clock', priceEnv: 'STRIPE_BOOK_OCLOCK_MUG_PRICE_ID', productEnv: 'STRIPE_BOOK_OCLOCK_MUG_PRODUCT_ID', artEnv: 'INKTHREADABLE_BOOK_OCLOCK_MUG_ART_URL', imagePrefix: 'book-oclock-mug' } as const;

export const REALITY_PRODUCTS = [
  { ...HOODIE_PRODUCT, slug: 'a-book-a-day-keeps-reality-away-hoodie', name: 'A Book a Day Keeps Reality Away', priceEnv: 'STRIPE_REALITY_HOODIE_PRICE_ID', productEnv: 'STRIPE_REALITY_HOODIE_PRODUCT_ID', artEnv: 'INKTHREADABLE_REALITY_ART_URL', imagePrefix: 'photos/reality-book-hoodie-v3' },
  { ...SHIRT_PRODUCT, slug: 'a-book-a-day-keeps-reality-away-t-shirt', name: 'A Book a Day Keeps Reality Away', priceEnv: 'STRIPE_REALITY_SHIRT_PRICE_ID', productEnv: 'STRIPE_REALITY_SHIRT_PRODUCT_ID', artEnv: 'INKTHREADABLE_REALITY_ART_URL', imagePrefix: 'photos/reality-book-shirt-v3' },
  { ...TOTE_PRODUCTS[0], slug: 'a-book-a-day-keeps-reality-away-tote', name: 'A Book a Day Keeps Reality Away', priceEnv: 'STRIPE_REALITY_TOTE_PRICE_ID', productEnv: 'STRIPE_REALITY_TOTE_PRODUCT_ID', artEnv: 'INKTHREADABLE_REALITY_ART_URL', imagePrefix: 'photos/reality-book-tote-v3' },
] as const;

export const BOOKS_OR_ME_PRODUCTS = [
  { ...SHIRT_PRODUCT, slug: 'books-or-me-t-shirt', name: 'Books or Me', priceEnv: 'STRIPE_BOOKS_OR_ME_SHIRT_PRICE_ID', productEnv: 'STRIPE_BOOKS_OR_ME_SHIRT_PRODUCT_ID', artEnv: 'INKTHREADABLE_BOOKS_OR_ME_SHIRT_ART_URL', imagePrefix: 'books-or-me-shirt' },
  { ...TOTE_PRODUCTS[0], slug: 'books-or-me-tote', name: 'Books or Me', priceEnv: 'STRIPE_BOOKS_OR_ME_TOTE_PRICE_ID', productEnv: 'STRIPE_BOOKS_OR_ME_TOTE_PRODUCT_ID', artEnv: 'INKTHREADABLE_BOOKS_OR_ME_TOTE_ART_URL', imagePrefix: 'books-or-me-tote' },
] as const;

export const BOOKVOYAGER_PRODUCTS = [
  { ...HOODIE_PRODUCT, slug: 'bookvoyager-hoodie', name: 'Bookvoyager', imagePrefix: 'bookvoyager-hoodie', priceEnv: 'STRIPE_BOOKVOYAGER_HOODIE_PRICE_ID', productEnv: 'STRIPE_BOOKVOYAGER_HOODIE_PRODUCT_ID', artEnv: 'INKTHREADABLE_BOOKVOYAGER_ART_URL' },
  { ...SHIRT_PRODUCT, slug: 'bookvoyager-t-shirt', name: 'Bookvoyager', imagePrefix: 'bookvoyager-shirt', priceEnv: 'STRIPE_BOOKVOYAGER_SHIRT_PRICE_ID', productEnv: 'STRIPE_BOOKVOYAGER_SHIRT_PRODUCT_ID', artEnv: 'INKTHREADABLE_BOOKVOYAGER_ART_URL' },
  { ...TOTE_PRODUCTS[0], slug: 'bookvoyager-tote', name: 'Bookvoyager', imagePrefix: 'bookvoyager-tote', priceEnv: 'STRIPE_BOOKVOYAGER_TOTE_PRICE_ID', productEnv: 'STRIPE_BOOKVOYAGER_TOTE_PRODUCT_ID', artEnv: 'INKTHREADABLE_BOOKVOYAGER_ART_URL' },
] as const;

export const PLOT_THICKENED_PRODUCT = {
  ...SHIRT_PRODUCT,
  slug: 'the-plot-thickened-t-shirt',
  name: 'The Plot Thickened. So Did He.',
  imagePrefix: 'plot-thickened-shirt',
  priceEnv: 'STRIPE_PLOT_THICKENED_SHIRT_PRICE_ID',
  productEnv: 'STRIPE_PLOT_THICKENED_SHIRT_PRODUCT_ID',
  artEnv: 'INKTHREADABLE_PLOT_THICKENED_ART_URL',
} as const;

export const isUnisexShirt = (slug: string) => slug === PLOT_THICKENED_PRODUCT.slug;

export const SHOP_PRODUCTS = [PLOT_THICKENED_PRODUCT, ...BOOKVOYAGER_PRODUCTS, ...BOOKS_OR_ME_PRODUCTS, ...REALITY_PRODUCTS, BOOK_OCLOCK_MUG_PRODUCT, IMPOSSIBLE_MUG_PRODUCT, ...LITERARY_PRODUCTS, ...TOTE_PRODUCTS, SHIRT_PRODUCT, FICTIONAL_SHIRT_PRODUCT, ...SPORTS_PRODUCTS, ORD_MUG_PRODUCT, MUG_PRODUCT, PLOT_MUG_PRODUCT, VAMPIRE_TOTE_PRODUCT, BUTTERFLY_HOODIE_PRODUCT, HOODIE_PRODUCT] as const;
export function validShirtSize(size: unknown): size is typeof SHIRT_SIZES[number] {
  return typeof size === 'string' && (SHIRT_SIZES as readonly string[]).includes(size);
}

export function productSizes(slug: string): readonly string[] { return getToteProduct(slug)?.kind === 'hoodie' ? HOODIE_SIZES : getToteProduct(slug)?.kind === 'shirt' ? SHIRT_SIZES : []; }
export function validProductSize(slug: string, size: unknown) { return typeof size === 'string' && productSizes(slug).includes(size); }

export function getToteProduct(slug: string) {
  return SHOP_PRODUCTS.find(product => product.slug === slug);
}
export const TOTE_PRICE_PENCE = 1999;
export const SHOP_URL = 'https://www.marlowquinn.com';
export const EUROPE_ONE = ['AT', 'DE', 'FR', 'IT', 'NL'];
export const EUROPE_TWO = ['AL','AD','AM','AZ','BE','BA','BG','HR','CY','CZ','DK','EE','FO','FI','GE','GI','GR','GL','HU','IS','IE','KZ','KG','LV','LI','LT','LU','MK','MT','MD','MC','ME','NO','PL','PT','RO','SM','RS','SK','SI','ES','SE','CH','TJ','TR','TM','UA','UZ','VA'];
// Initial launch destinations. Other destinations require a carrier availability check.
export const SHOP_COUNTRIES = ['GB','US','CA', ...EUROPE_ONE, ...EUROPE_TWO, 'AU','NZ','JP','SG','HK','KR','TW','MY','TH','ZA','AE','IL','MX','BR','AR','CL','IN'];

export const MAX_TOTE_QUANTITY = 6;

export function deliveryQuote(country: string, quantity = 1, slug = TOTE_SLUG) {
  const product = getToteProduct(slug);
  if (!product || !SHOP_COUNTRIES.includes(country) || !Number.isInteger(quantity) || quantity < 1 || quantity > MAX_TOTE_QUANTITY) return null;
  if (product.kind === 'hoodie' && country !== 'GB') return null;
  if (country === 'GB') return { amount: 0, label: 'UK tracked delivery included' };
  // Mugs use the supplier's 150 g shipping band, with £3.78 UK postage included per mug.
  // Rates: Inkthreadable shipping-costs, checked 17 November 2026. US mug duty: 18.5%.
  if (product.kind === 'mug') {
    const courier = quantity >= 5;
    const allowance = 378 * quantity;
    let postage: number;
    let label: string;
    if (country === 'US') {
      postage = [1489, 1614, 1897, 2394, 3780, 3780][quantity - 1];
      return { amount: Math.max(0, Math.ceil(((postage - allowance) * 1000 + product.usDutyPermille * product.pricePence * quantity) / (1000 - product.usDutyPermille))), label: courier ? 'US courier delivery and import duty' : 'US tracked delivery and import duty' };
    }
    if (country === 'CA') { postage = courier ? 3780 : 1499; label = courier ? 'Canada courier delivery' : 'Canada tracked delivery'; }
    else if (EUROPE_ONE.includes(country)) { postage = courier ? 2389 : quantity <= 2 ? 1086 : 1327; label = courier ? 'Europe courier delivery' : 'Europe tracked delivery'; }
    else if (EUROPE_TWO.includes(country)) { postage = courier ? 2389 : quantity <= 2 ? 1303 : 1592; label = courier ? 'Europe courier delivery' : 'Europe tracked delivery'; }
    else { postage = courier ? 3780 : quantity <= 2 ? 2006 : 3050; label = courier ? 'International courier delivery' : 'International tracked delivery'; }
    return { amount: Math.max(0, postage - allowance), label };
  }
  let postage: number;
  let label: string;
  if (country === 'US') {
    postage = [1038,1614,1614,1897,2345,2394][quantity - 1];
    // Duty applies to the customer's product price plus the delivery charge itself.
    const amount = Math.max(0, Math.ceil(((postage - 288 * quantity) * 1000 + product.usDutyPermille * product.pricePence * quantity) / (1000 - product.usDutyPermille)));
    return { amount, label: 'US tracked delivery and import duty' };
  }
  if (country === 'CA') { postage = quantity === 1 ? 1031 : 1499; label = 'Canada tracked delivery'; }
  else if (EUROPE_ONE.includes(country)) { postage = quantity === 1 ? 942 : quantity <= 3 ? 1086 : 1327; label = 'Europe tracked delivery'; }
  else if (EUROPE_TWO.includes(country)) { postage = quantity === 1 ? 1084 : quantity <= 3 ? 1303 : 1592; label = 'Europe tracked delivery'; }
  else { postage = quantity === 1 ? 1224 : quantity <= 3 ? 2006 : 3050; label = 'International tracked delivery'; }
  return { amount: Math.max(0, postage - 288 * quantity), label };
}

export function checkoutReady(slug = TOTE_SLUG) {
  const product = getToteProduct(slug);
  if (!product) return false;
  return process.env.SHOP_CHECKOUT_ENABLED === 'true' && process.env.SHOP_FULFILLMENT_ENABLED === 'true' && Boolean(
    process.env.STRIPE_RESTRICTED_KEY && process.env.STRIPE_WEBHOOK_SECRET &&
    process.env[product.priceEnv] && process.env[product.productEnv] &&
    process.env.INKTHREADABLE_APP_ID && process.env.INKTHREADABLE_SECRET &&
    (product.kind !== 'tote' || process.env.INKTHREADABLE_TOTE_PN) && process.env[product.artEnv] &&
    process.env.INKTHREADABLE_BRAND && (process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN)
  );
}

export function hasColourOptions(slug: string) { return SPORTS_PRODUCTS.some(product => product.slug === slug); }
export function getProductColour(slug: string, value: unknown): 'black' | 'white' | undefined {
  const product = getToteProduct(slug);
  if (!product) return undefined;
  if (product.kind === 'mug') return value === 'white' ? 'white' : undefined;
  if (!hasColourOptions(slug)) return value === undefined || value === 'black' ? 'black' : undefined;
  return value === 'black' || value === 'white' ? value : undefined;
}
export function productImagePrefix(slug: string, colour: 'black' | 'white' = 'black') {
  const product = getToteProduct(slug);
  return product ? product.imagePrefix + (hasColourOptions(slug) ? '-' + colour : '') : '';
}

// Retain verification of the already-paid personal sample after moving to retail pricing.
export function paidUnitPrice(slug: string, priceId: string | undefined): number | null {
  const product = getToteProduct(slug);
  if (!product || !priceId) return null;
  if (slug === HOODIE_SLUG && priceId === 'price_1Ud6UpBeoJbpABNhpp7Cbrwf') return 2400;
  return priceId === process.env[product.priceEnv] ? product.pricePence : null;
}
