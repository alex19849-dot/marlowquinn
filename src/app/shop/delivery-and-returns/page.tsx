import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = {
  title: 'Delivery & returns',
  description: 'UK delivery, production times, cancellations and returns for the Marlow Quinn shop.',
  alternates: { canonical: '/shop/delivery-and-returns' },
};
export default function DeliveryAndReturns() {
  return <main id="main-content" className="page-width page-section privacy-copy">
    <p className="eyebrow">The shop details</p><h1>Delivery & returns</h1>
    <p>For physical products purchased directly from the Marlow Quinn shop. Purchases from Amazon or another retailer are handled by that retailer.</p>
    <h2>Made for you, then sent to you</h2>
    <p>Our products are printed to order. Please allow 3 to 5 working days for production before dispatch. UK tracked delivery is included in the displayed product price and normally takes a further 2 to 5 days. These are estimates, not guaranteed delivery dates; busy periods and public holidays can take longer.</p>
    <p>International delivery charges are shown in your basket before payment. Availability and delivery times depend on your destination and the products selected. Any applicable import charges are explained at checkout.</p>
    <h2>Changed your mind?</h2>
    <p>For standard, non-personalised products, tell us you wish to cancel within 14 days after the day you receive your order. You then have a further 14 days to send the products back. Where an order arrives in separate deliveries, the cancellation window runs from receipt of the last item.</p>
    <p>You may inspect or try on an item as you would in a shop. Please return it in its original condition, with packaging where possible. We may reduce a refund for loss of value caused by handling beyond what is necessary to check the item. We do not charge a restocking fee.</p>
    <p>You pay the direct cost of return postage for change-of-mind returns. Keep proof of posting. Contact us for the return instructions and address; do not send returns to the printer or the address on the parcel without checking with us first.</p>
    <h2>How to arrange a return</h2>
    <p><Link href="/contact" className="text-link">Contact Marlow Quinn</Link> with your order number, the email used at checkout and which items you wish to return. A clear message that you wish to cancel is sufficient; you do not need to give a reason. Our reply is not a condition of exercising your cancellation right.</p>
    <h2>Refunds</h2>
    <p>Refunds go to the original payment method within 14 days of us receiving the returned goods or evidence that you have sent them back, whichever is earlier. For a cancelled order, we refund the standard outbound delivery charge if one was paid. Any extra cost of an upgraded delivery service is not refundable. UK standard delivery is already included in our prices.</p>
    <h2>Faulty, damaged or incorrect items</h2>
    <p>Please contact us with your order number and a description of the problem; photographs are helpful if available. We cover reasonable agreed return costs for faulty, damaged or incorrect products. We will arrange the appropriate refund, repair or replacement in line with your consumer rights. Your statutory rights are not limited by the change-of-mind return window.</p>
    <h2>Personalised products and exchanges</h2>
    <p>If an item is genuinely made to your individual specifications or clearly personalised, change-of-mind cancellation rights may not apply. Printing a standard shop design to order does not by itself make it personalised. Faulty-product rights still apply.</p>
    <p>We do not offer direct change-of-mind exchanges. Please arrange a return and place a new order for the size or design you want. This does not affect remedies for faulty or incorrect products.</p>
    <p className="fine-print">Updated 4 December 2026. This policy does not affect your statutory rights.</p>
    <Link href="/shop" className="text-link">Back to the shop</Link>
  </main>;
}
