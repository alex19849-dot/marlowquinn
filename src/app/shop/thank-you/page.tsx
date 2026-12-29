import { createHash } from 'node:crypto';
import { ShopEvent } from '@/components/ShopEvents';
import { basketFromMetadata } from '@/lib/basket';
import type { Metadata } from 'next';
import Link from 'next/link';
import ClearPurchasedBasket from '@/components/ClearPurchasedBasket';
import type { BasketItem } from '@/lib/basket';
import EmailReceipt from '@/components/EmailReceipt';
import { stripeClient } from '@/lib/stripe';
import { getToteProduct } from '@/lib/shop';

export const metadata: Metadata = { title: 'Your order', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function ThankYou({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  let purchased: BasketItem[] | null = null;
  let receipt: {transaction_id:string; value:number; shipping:number} | undefined;
  let paid = false;
  let pending = false;
  if (session_id && /^cs_live_[a-zA-Z0-9]+$/.test(session_id)) {
    try {
      const session = await stripeClient().checkout.sessions.retrieve(session_id);
      if (session.livemode && (getToteProduct(session.metadata?.website_slug || '') || basketFromMetadata(session.metadata))) {
        paid = session.payment_status === 'paid';
        if (paid) {
          purchased = basketFromMetadata(session.metadata);
          if (session.currency === 'gbp' && session.amount_subtotal != null) {
            receipt = { transaction_id: createHash('sha256').update(session.id).digest('hex').slice(0,32),
              value: session.amount_subtotal / 100, shipping: (session.total_details?.amount_shipping || 0) / 100 };
          }
        }
        pending = session.status === 'complete' && session.payment_status === 'unpaid';
      }
    } catch { /* Never claim payment was received without confirmation from Stripe. */ }
  }
  return <main id="main-content" className="page-width page-section"><div className="form-shell"><p className="eyebrow">The Marlow Quinn shop</p><h1>{paid ? 'Thank you. Your payment is received.' : pending ? 'Your payment is processing.' : 'Let’s check your order.'}</h1><p>{paid ? 'Your order will be made especially for you. Please allow 3 to 5 working days for production, plus delivery.' : pending ? 'Your payment provider is still confirming the payment. Your order will enter fulfilment once payment is confirmed.' : 'We could not confirm a completed payment here. Please check your Stripe receipt before trying another payment, or contact us if you need help.'}</p>{paid && session_id && <><p>Your payment receipt will be sent by Stripe to the email address entered at checkout. Check your spam folder if it has not arrived.</p>{receipt && <ShopEvent name="purchase" rows={purchased || []} data={receipt}/>}<EmailReceipt sessionId={session_id}/>
  <p>Once your order arrives, I’d love to hear what you think. <Link className="text-link" href="/contact">Share your feedback</Link>. I’ll ask before sharing it publicly.</p>{purchased && <ClearPurchasedBasket items={purchased} session={session_id}/>}</>}<div className="button-row"><Link href="/shop" className="button-primary">Back to the shop</Link><Link href="/contact" className="button-secondary">Ask about an order</Link></div></div></main>;
}
