import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronDown, ShieldCheck } from 'lucide-react';
import SEOHead from '../components/ui/SEOHead';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';

const tiers = [
  {
    name: 'Seed',
    monthlyPrice: 'Free',
    annualPrice: 'Free',
    description: 'Get started with the basics',
    features: [
      'Daily rituals (3 templates)',
      'Basic journal',
      'Community read access',
    ],
    cta: 'Start Free',
    popular: false,
  },
  {
    name: 'Bloom',
    monthlyPrice: '$12',
    annualPrice: '$9.60',
    description: 'For committed practitioners',
    features: [
      'Everything in Seed',
      'Focus Flow Engine',
      'Full journal with all formats',
      'Community participation',
      'Wellness Analytics',
    ],
    cta: 'Start 14-Day Trial',
    popular: true,
  },
  {
    name: 'Thrive',
    monthlyPrice: '$29',
    annualPrice: '$23.20',
    description: 'For wellness teams & coaches',
    features: [
      'Everything in Bloom',
      'Unlimited everything',
      'Team circles',
      'Coach dashboard',
      'Priority support',
    ],
    cta: 'Start 14-Day Trial',
    popular: false,
  },
];

const comparisonRows = [
  { feature: 'Daily Rituals', seed: '3 templates', bloom: 'Unlimited', thrive: 'Unlimited' },
  { feature: 'Focus Flow Engine', seed: '—', bloom: 'Full access', thrive: 'Full access' },
  { feature: 'Digital Detox Planner', seed: '—', bloom: 'Full access', thrive: 'Full access' },
  { feature: 'Mind-Body Journal', seed: 'Basic', bloom: 'All 5 formats', thrive: 'All 5 formats' },
  { feature: 'Community Circles', seed: 'Read only', bloom: 'Participate', thrive: 'Create & manage' },
  { feature: 'Wellness Analytics', seed: '—', bloom: 'Personal', thrive: 'Personal + Team' },
  { feature: 'Coach Dashboard', seed: '—', bloom: '—', thrive: 'Full access' },
  { feature: 'Team Management', seed: '—', bloom: '—', thrive: 'Up to 50 members' },
  { feature: 'Priority Support', seed: '—', bloom: '—', thrive: 'Included' },
  { feature: 'Data Export', seed: '—', bloom: 'CSV', thrive: 'CSV + API' },
];

const billingFaqs = [
  {
    q: 'Can I switch between plans?',
    a: 'Yes, you can upgrade or downgrade at any time. When upgrading, you\'ll be prorated for the remainder of your billing cycle. When downgrading, the change takes effect at the end of your current period.',
  },
  {
    q: 'What happens after the 14-day trial?',
    a: 'If you decide Zentrify is right for you, your subscription begins automatically. If not, simply cancel before the trial ends and you won\'t be charged anything.',
  },
  {
    q: 'Do you offer refunds?',
    a: 'We offer a 30-day money-back guarantee on all paid plans. If you\'re not satisfied for any reason, contact us within 30 days of your purchase for a full refund — no questions asked.',
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(false);
  const [showComparison, setShowComparison] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      <SEOHead
        title="Pricing"
        description="Simple, transparent pricing for Zentrify. No hidden fees, no data selling. Start free or choose the plan that fits your wellness journey."
      />

      {/* Hero */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl sm:text-5xl text-charcoal"
          >
            Simple, Transparent Pricing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-body text-lg text-warmgray"
          >
            No hidden fees. No data selling. Just your wellness, supported.
          </motion.p>
        </div>
      </section>

      {/* Toggle */}
      <section className="pb-8 bg-cream">
        <div className="flex items-center justify-center gap-4">
          <span className={`font-body text-sm ${!annual ? 'text-charcoal font-semibold' : 'text-warmgray'}`}>
            Monthly
          </span>
          <button
            onClick={() => setAnnual(!annual)}
            className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
              annual ? 'bg-sage' : 'bg-sand'
            }`}
            role="switch"
            aria-checked={annual}
            aria-label="Toggle annual billing"
          >
            <span
              className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform duration-300 ${
                annual ? 'translate-x-7' : 'translate-x-0.5'
              }`}
            />
          </button>
          <span className={`font-body text-sm ${annual ? 'text-charcoal font-semibold' : 'text-warmgray'}`}>
            Annual
          </span>
          {annual && <Badge color="gold">Save 20%</Badge>}
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-16 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {tiers.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative rounded-2xl p-6 ${
                  tier.popular
                    ? 'bg-white shadow-lg ring-2 ring-gold'
                    : 'bg-white shadow-sm'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge color="gold">Most Popular</Badge>
                  </div>
                )}

                <h3 className="font-display text-2xl text-charcoal">{tier.name}</h3>
                <p className="font-body text-sm text-warmgray mt-1">{tier.description}</p>

                <div className="mt-6 mb-6">
                  <span className="font-display text-4xl text-charcoal">
                    {annual ? tier.annualPrice : tier.monthlyPrice}
                  </span>
                  {tier.monthlyPrice !== 'Free' && (
                    <span className="font-body text-sm text-warmgray">/mo</span>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2">
                      <Check size={18} className="text-sage flex-shrink-0 mt-0.5" />
                      <span className="font-body text-sm text-charcoal">{f}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={tier.popular ? 'primary' : 'ghost'}
                  className="w-full"
                >
                  {tier.cta}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compare All Features */}
      <section className="pb-16 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <button
            onClick={() => setShowComparison(!showComparison)}
            className="flex items-center gap-2 mx-auto font-body text-sm font-semibold text-sage hover:text-sage-dark transition-colors"
          >
            Compare All Features
            <ChevronDown
              size={16}
              className={`transition-transform duration-200 ${showComparison ? 'rotate-180' : ''}`}
            />
          </button>

          {showComparison && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ duration: 0.3 }}
              className="mt-8 overflow-x-auto"
            >
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-sand/30">
                    <th className="text-left font-body font-semibold text-charcoal py-3 pr-4">Feature</th>
                    <th className="text-center font-body font-semibold text-charcoal py-3 px-4">Seed</th>
                    <th className="text-center font-body font-semibold text-charcoal py-3 px-4">Bloom</th>
                    <th className="text-center font-body font-semibold text-charcoal py-3 px-4">Thrive</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={i} className="border-b border-sand/20">
                      <td className="font-body text-sm text-charcoal py-3 pr-4">{row.feature}</td>
                      <td className="font-body text-sm text-warmgray text-center py-3 px-4">{row.seed}</td>
                      <td className="font-body text-sm text-warmgray text-center py-3 px-4">{row.bloom}</td>
                      <td className="font-body text-sm text-warmgray text-center py-3 px-4">{row.thrive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </div>
      </section>

      {/* Money-Back Guarantee */}
      <section className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <ShieldCheck size={24} className="text-sage" />
            <h3 className="font-display text-xl text-charcoal">30-Day Money-Back Guarantee</h3>
          </div>
          <p className="font-body text-warmgray">No questions asked.</p>
        </div>
      </section>

      {/* Billing FAQ */}
      <section className="py-16 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-2xl text-charcoal text-center mb-8">Billing Questions</h2>
          <div className="space-y-3">
            {billingFaqs.map((faq, i) => (
              <div key={i} className="border border-sand/30 rounded-xl overflow-hidden bg-white">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-cream/50 transition-colors"
                  aria-expanded={openFaq === i}
                >
                  <span className="font-body font-semibold text-charcoal pr-4">{faq.q}</span>
                  <ChevronDown
                    size={20}
                    className={`text-warmgray flex-shrink-0 transition-transform duration-200 ${
                      openFaq === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    className="px-5 pb-5"
                  >
                    <p className="font-body text-warmgray leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
