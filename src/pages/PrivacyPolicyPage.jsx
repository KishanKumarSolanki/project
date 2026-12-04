import { Database, Lock, ShieldCheck } from 'lucide-react'
import PolicyLayout from '../components/common/PolicyLayout'

const HIGHLIGHTS = [
  { label: 'Payment Security', value: '256-bit Encrypted via Razorpay', Icon: Lock },
  { label: 'Account Auth', value: 'Protected by Firebase Auth', Icon: ShieldCheck },
  { label: 'Data Privacy', value: 'Never Sold to Third Parties', Icon: Database },
]

const SECTIONS = [
  {
    heading: 'Information We Collect',
    paragraphs: [
      'When you create an account or place an order on Dori Taaga, we collect only the details needed to fulfil and deliver your sarees smoothly:',
    ],
    bullets: [
      'Contact details: your full name, email address, and mobile number.',
      'Delivery details: shipping address, city, state, PIN code, and country.',
      'Order & preferences: items ordered, wishlist items, and cart selections saved locally in your browser.',
    ],
  },
  {
    heading: 'Payment & Financial Data',
    paragraphs: [
      'All online payments are processed securely through Razorpay. Dori Taaga never collects, stores, or has access to your credit/debit card numbers, CVV, net banking credentials, or UPI PIN.',
    ],
  },
  {
    heading: 'How We Use Your Information',
    bullets: [
      'To process your Razorpay payment and create your order in our system.',
      'To share shipping details with trusted courier partners (such as Shiprocket) to deliver your parcel and provide tracking updates.',
      'To communicate order updates, 15-day preorder dispatch timelines, or respond to support questions.',
    ],
  },
  {
    heading: 'Data Protection & Contact',
    paragraphs: [
      'Your account data is stored securely in Google Firebase with strict access rules so only you and authorized store administrators can access your order records.',
      'If you wish to update or delete your account information, please email us at doritaagakirti1@gmail.com.',
    ],
  },
]

function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      eyebrow="Your Trust Matters"
      title="Privacy Policy"
      subtitle="How Dori Taaga collects, protects, and uses your personal information."
      updatedAt="December 2026"
      highlights={HIGHLIGHTS}
      sections={SECTIONS}
      cta={{
        title: 'Have privacy or data questions?',
        description: 'Reach out to our team directly and we will respond promptly.',
        label: 'Contact Us',
        to: '/contact',
      }}
    />
  )
}

export default PrivacyPolicyPage
