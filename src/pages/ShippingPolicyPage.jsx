import { Clock, Globe, Truck } from 'lucide-react'
import PolicyLayout from '../components/common/PolicyLayout'

const HIGHLIGHTS = [
  { label: 'Domestic Shipping', value: 'Free Pan-India Delivery', Icon: Truck },
  { label: 'Global Orders', value: 'International Shipping Available', Icon: Globe },
  { label: 'Preorder Items', value: 'Crafted & Dispatched in 15 Days', Icon: Clock },
]

const SECTIONS = [
  {
    heading: 'Free Pan-India Shipping',
    paragraphs: [
      'Every order across India qualifies for complimentary shipping via our trusted logistics partners (including Shiprocket courier networks).',
      'Once your order is confirmed and packed at our studio, standard delivery typically takes 4 to 6 business days depending on your city or town.',
    ],
  },
  {
    heading: 'International Shipping',
    paragraphs: [
      'We are proud to deliver handcrafted Indian weaves worldwide. International shipping is available across major countries.',
      'Delivery timelines and applicable international courier charges or customs duties depend on the destination country. Reach out to our team via Contact Us for custom international shipping assistance.',
    ],
  },
  {
    heading: 'In-Stock vs. Preorder Dispatch Timelines',
    bullets: [
      'Ready-to-ship sarees: Dispatched within 24–48 business hours after payment confirmation.',
      'Preorder (out-of-stock) sarees: Handcrafted on order by our weavers and dispatched within 15 days. Order tracking activates once your saree is crafted and handed over to the courier after 15 days.',
      'Custom Fall & Pico finishing (when requested) may add 1–2 business days before dispatch.',
    ],
  },
  {
    heading: 'Live Order Tracking',
    paragraphs: [
      'You can check your order status, Razorpay payment receipt, and courier shipment details anytime on the My Orders page (/orders) in your account.',
    ],
  },
]

function ShippingPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Shipping & Delivery"
      title="Shipping Policy"
      subtitle="Free Pan-India shipping and worldwide delivery, packed carefully from our looms to your wardrobe."
      updatedAt="December 2026"
      highlights={HIGHLIGHTS}
      sections={SECTIONS}
      cta={{
        title: 'Already placed an order?',
        description: 'View live dispatch and courier tracking updates in My Orders.',
        label: 'Track My Order',
        to: '/orders',
      }}
    />
  )
}

export default ShippingPolicyPage
