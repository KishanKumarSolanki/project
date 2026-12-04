import { CheckCircle2, CreditCard, Sparkles } from 'lucide-react'
import PolicyLayout from '../components/common/PolicyLayout'

const HIGHLIGHTS = [
  { label: 'Craft Authenticity', value: '100% Handwoven & Curated', Icon: Sparkles },
  { label: 'Payments', value: 'Online Payments via Razorpay', Icon: CreditCard },
  { label: 'Order Transparency', value: 'Clear Stock & 15-Day Preorder Terms', Icon: CheckCircle2 },
]

const SECTIONS = [
  {
    heading: '1. Acceptance of Terms',
    paragraphs: [
      'By accessing or purchasing from Dori Taaga, you agree to be bound by these Terms & Conditions. Please read them carefully before placing an order.',
    ],
  },
  {
    heading: '2. Handcrafted Product Characteristics',
    paragraphs: [
      'Each saree at Dori Taaga is crafted by handloom weavers and skilled artisans. Minor irregularities in weave, texture, motif placement, or subtle colour variations due to lighting and screen calibration are natural hallmarks of authentic handmade textiles, not defects.',
    ],
  },
  {
    heading: '3. Pricing & Online Payments',
    bullets: [
      'All prices are listed in Indian Rupees (INR) and are inclusive of applicable taxes unless stated otherwise.',
      'Orders are confirmed upon successful online payment verification through Razorpay (UPI, Credit/Debit Cards, Net Banking, and Wallets).',
      'We reserve the right to update product pricing, discounts, and availability without prior notice.',
    ],
  },
  {
    heading: '4. Shipping & 15-Day Preorders',
    bullets: [
      'In-stock orders are dispatched within 24–48 business hours with free Pan-India delivery; international shipping is also available.',
      'Products marked as Preorder are handcrafted specifically against your confirmed order and carry a 15-day crafting and dispatch timeline. Courier tracking activates after the 15-day crafting period.',
    ],
  },
  {
    heading: '5. Order Finality',
    paragraphs: [
      'Please review your selected saree, colour variant, Fall & Pico preferences, and shipping address carefully before completing payment. All confirmed orders are processed immediately for weaving/dispatch and are final.',
    ],
  },
  {
    heading: '6. Intellectual Property',
    paragraphs: [
      'All brand logos, photography, product descriptions, and website design elements belong to Dori Taaga and may not be copied, reproduced, or used commercially without written permission.',
    ],
  },
]

function TermsPage() {
  return (
    <PolicyLayout
      eyebrow="Store Guidelines"
      title="Terms & Conditions"
      subtitle="Clear terms governing purchases, handloom craftsmanship, preorders, and website use at Dori Taaga."
      updatedAt="December 2026"
      highlights={HIGHLIGHTS}
      sections={SECTIONS}
      cta={{
        title: 'Need help with an order or custom request?',
        description: 'Our team is happy to assist you before or after purchase.',
        label: 'Contact Support',
        to: '/contact',
      }}
    />
  )
}

export default TermsPage
