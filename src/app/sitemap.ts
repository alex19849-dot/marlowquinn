import { PLOT_THICKENED_PRODUCT, BOOKVOYAGER_PRODUCTS, BOOKS_OR_ME_PRODUCTS, REALITY_PRODUCTS, LITERARY_PRODUCTS, SPORTS_PRODUCTS, BOOK_OCLOCK_MUG_PRODUCT, IMPOSSIBLE_MUG_PRODUCT, ORD_MUG_PRODUCT, MUG_PRODUCT, PLOT_MUG_PRODUCT, VAMPIRE_TOTE_PRODUCT, HOODIE_PRODUCT, BUTTERFLY_HOODIE_PRODUCT } from '@/lib/shop';
import { books } from "@/data/books";

export default function sitemap() {
  const baseUrl = "https://www.marlowquinn.com";

  const staticPages = ["", "/books", "/about", "/newsletter", "/contact", "/privacy", "/shop/delivery-and-returns", "/shop", "/shop/good-manners-filthy-bookshelf", "/shop/easily-distracted-by-fictional-men", "/shop/good-manners-filthy-bookshelf-t-shirt", "/shop/easily-distracted-by-fictional-men-t-shirt"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
    })
  );

  const bookPages = books.map((book) => ({
    url: `${baseUrl}/books/${book.slug}`,
    lastModified: new Date(),
  }));

  return [...staticPages, ...bookPages, ...[PLOT_THICKENED_PRODUCT, ...BOOKVOYAGER_PRODUCTS, ...BOOKS_OR_ME_PRODUCTS, ...REALITY_PRODUCTS, ...LITERARY_PRODUCTS, ...SPORTS_PRODUCTS, BOOK_OCLOCK_MUG_PRODUCT, IMPOSSIBLE_MUG_PRODUCT, ORD_MUG_PRODUCT, MUG_PRODUCT, PLOT_MUG_PRODUCT, VAMPIRE_TOTE_PRODUCT, HOODIE_PRODUCT, BUTTERFLY_HOODIE_PRODUCT].map(product => ({ url: `${baseUrl}/shop/${product.slug}`, lastModified: new Date() }))];
}
