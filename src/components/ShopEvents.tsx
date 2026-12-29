'use client';

import { useEffect, useRef } from 'react';
import type { BasketItem } from '@/lib/basket';
import { getToteProduct } from '@/lib/shop';

type EventName = 'view_item_list' | 'view_item' | 'view_cart' | 'add_to_cart' | 'remove_from_cart' | 'begin_checkout' | 'checkout_error' | 'purchase';
type Data = { transaction_id?: string; value?: number; shipping?: number };
type AnalyticsWindow = Window & { gtag?: (...args: unknown[]) => void; mqAnalyticsReady?: boolean };

export function cleanAnalyticsUrl(value: string) {
  if (!value) return '';
  try {
    const url = new URL(value);
    if (url.pathname.startsWith('/shop/thank-you') || url.searchParams.has('session_id')) {
      url.searchParams.delete('session_id');
      if (url.pathname.startsWith('/shop/thank-you')) url.search = '';
    }
    return url.href;
  } catch { return ''; }
}

export function trackShop(name: EventName, rows: BasketItem[], data: Data = {}) {
  try {
    const w = window as AnalyticsWindow;
    if (!w.mqAnalyticsReady || !w.gtag || localStorage.getItem('marlow-analytics-v1') !== 'allow') return false;
    const items = rows.map(row => {
      const product = getToteProduct(row.slug)!;
      return { item_id: product.slug, item_name: product.name, item_brand: 'Marlow Quinn',
        item_category: product.kind, item_variant: [row.colour, row.size].filter(Boolean).join('/'),
        price: product.pricePence / 100, quantity: row.quantity };
    });
    const key = data.transaction_id && 'mq-event-' + data.transaction_id;
    if (key && localStorage.getItem(key)) return true;
    const amount = items.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0);
    w.gtag('event', name, { currency: 'GBP', value: amount / 100, items, ...data, page_location: cleanAnalyticsUrl(window.location.href), page_referrer: cleanAnalyticsUrl(document.referrer) });
    if (key) localStorage.setItem(key, '1');
    return true;
  } catch { return false; } // Measurement must never prevent checkout.
}

export function ShopEvent({ name, rows, data }: { name: 'view_item_list' | 'view_item' | 'view_cart' | 'purchase'; rows: BasketItem[]; data?: Data }) {
  const sent = useRef(false);
  useEffect(() => {
    function send() {
      if (!sent.current) sent.current = trackShop(name, rows, data);
    }
    send();
    window.addEventListener('mq-analytics-ready', send);
    return () => window.removeEventListener('mq-analytics-ready', send);
  }, [name, rows, data]);
  return null;
}
