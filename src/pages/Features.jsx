import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Brain,
  CalendarOff,
  BookOpen,
  Users,
  BarChart3,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import SEOHead from '../components/ui/SEOHead';

const features = [
  {
    icon: <Clock size={28} />,
    title: 'Daily Wellness Rituals',
    description:
      'Start and end each day with guided routines tailored to your current energy level. Zentrify adapts your morning and evening rituals so they meet you where you are — not where you think you should be.',
    benefits: [
      'Personalized routines based on daily energy assessment',
      'Flexible duration from 5 to 30 minutes',
      'Gentle reminders that respect your schedule',
    ],
  },
  {
    icon: <Brain size={28} />,
    title: 'Focus Flow Engine',
    description:
      'Forget the rigid 25-minute timer. Our adaptive focus sessions learn your natural rhythms and suggest optimal work-rest cycles that match your ultradian patterns throughout the day.',
    benefits: [
      'Adaptive intervals based on your energy patterns',
      'Intelligent break suggestions with movement prompts',
      'Deep work streak tracking and insights',
    ],
  },
  {
    icon: <CalendarOff size={28} />,
    title: 'Digital Detox Planner',
    description:
      'Protect your offline time with intention. Schedule digital-free windows, set gradual notification wind-downs, and create boundaries that your technology actually respects.',
    benefits: [
      'Scheduled notification suppression',
      'Gradual wind-down before bedtime',
      'Accountability check-ins after detox periods',
    ],
  },
  {
    icon: <BookOpen size={28} />,
    title: 'Mind-Body Journal',
    description:
      'Journaling meets data. Choose from five structured formats, track your mood over time, and discover patterns between your daily habits and your mental clarity.',
    benefits: [
      'Five structured journaling formats to reduce blank-page anxiety',
      'Mood and energy correlation insights',
      'Private, encrypted, and entirely yours',
    ],
  },
  {
    icon: <Users size={28} />,
    title: 'Community Circles',
    description:
      'Wellness is better shared. Join small accountability groups organized around shared intentions — from better sleep habits to deeper focus practices.',
    benefits: [
      'Small groups (4–8 people) for meaningful connection',
      'Shared intention setting and progress sharing',
      'Gentle nudges from peers, never pressure',
    ],
  },
  {
    icon: <BarChart3 size={28} />,
    title: 'Wellness Analytics',
    description:
      'See the big picture. Beautiful dashboards show your balance across focus, rest, movement, social connection, and digital habits — all in one place.',
    benefits: [
      'Holistic wellness score across life domains',
      'Weekly and monthly trend analysis',
      'Actionable insights, not just data',
    ],
  },
];

const faqs = [
  {
    q: 'Do I need any wellness experience to use Zentrify?',
    a: 'Not at all. Zentrify is designed for beginners and experienced practitioners alike. The app adapts to your current level and grows with you over time.',
  },
  {
    q: 'How is Zentrify different from other wellness apps?',
    a: 'Most wellness apps focus on a single dimension — meditation, habits, or productivity. Zentrify integrates all of these into one coherent practice, so your tools work together instead of competing for your attention.',
  },
  {
    q: 'Can I use Zentrify on mobile?',
    a: 'Yes. Zentrify is fully responsive and works beautifully on phones, tablets, and desktops. Native iOS and Android apps are coming soon.',
  },
  {
    q: 'Is my data private?',
    a: 'Absolutely. We use end-to-end encryption for journal entries, never sell your data, and give you full control over what you share — including the ability to export or delete everything at any time.',
  },
  {
    q: 'How long before I see results?',
    a: 'Most users report noticeable improvements in focus and daily calm within the first two weeks. Deeper patterns around sleep, energy, and overall well-being typically emerge within 4–6 weeks of consistent use.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. There are no contracts and no cancellation fees. You can cancel your subscription at any time from your account settings, and you\'ll retain access through the end of your billing period.',
  },
];

const steps = ['Assess', 'Plan', 'Practice', 'Reflect', 'Grow'];

export default function Features() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <>
      <SEOHead
        title="Features"
        description="Six interconnected wellness tools in one unified practice. Discover how Zentrify helps you build daily rituals, deep focus, and digital balance."
      />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl sm:text-5xl text-charcoal"
          >
            How Zentrify Works
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-body text-lg text-warmgray"
          >
            Six interconnected tools. One unified wellness practice.
          </motion.p>
        </div>
      </section>

      {/* Feature Deep-Dives */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20 md:space-y-28">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } gap-10 md:gap-16 items-center`}
              >
                {/* Image placeholder */}
                <div className="w-full md:w-1/2">
                  <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-sage/10 to-sand/20 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-2xl bg-sage/15 flex items-center justify-center text-sage">
                      {feature.icon}
                    </div>
                  </div>
                </div>

                {/* Text */}
                <div className="w-full md:w-1/2">
                  <h2 className="font-display text-2xl sm:text-3xl text-charcoal mb-4">
                    {feature.title}
                  </h2>
                  <p className="font-body text-warmgray leading-relaxed mb-6">
                    {feature.description}
                  </p>
                  <ul className="space-y-3">
                    {feature.benefits.map((b, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="mt-1 w-5 h-5 rounded-full bg-sage/10 flex items-center justify-center flex-shrink-0">
                          <span className="w-2 h-2 rounded-full bg-sage" />
                        </span>
                        <span className="font-body text-sm text-charcoal">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It All Connects */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl text-charcoal mb-12">How It All Connects</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {steps.map((step, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-sage text-cream flex items-center justify-center font-body font-semibold text-sm">
                    {step}
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <ArrowRight size={20} className="text-sage/40 hidden sm:block" />
                )}
              </div>
            ))}
          </div>
          <p className="mt-8 font-body text-warmgray max-w-xl mx-auto">
            Each tool feeds into the next, creating a continuous cycle of self-awareness and
            intentional growth.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-3xl text-charcoal text-center mb-12">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-sand/30 rounded-xl overflow-hidden">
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
