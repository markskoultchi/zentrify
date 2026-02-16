import { motion } from 'framer-motion';
import { Heart, Minimize2, FlaskConical, Users } from 'lucide-react';
import SEOHead from '../components/ui/SEOHead';

const values = [
  {
    icon: <Heart size={24} />,
    title: 'Intentionality',
    desc: "Every feature we build starts with a question: does this help someone live more deliberately? If the answer isn't a clear yes, we don't build it.",
  },
  {
    icon: <Minimize2 size={24} />,
    title: 'Simplicity',
    desc: 'Complexity is easy. Simplicity takes discipline. We work hard to make powerful tools that feel effortless to use.',
  },
  {
    icon: <FlaskConical size={24} />,
    title: 'Evidence-Based',
    desc: 'Our features are grounded in peer-reviewed research from neuroscience, behavioral psychology, and integrative medicine.',
  },
  {
    icon: <Users size={24} />,
    title: 'Community',
    desc: "Wellness isn't a solo endeavor. We design for connection, accountability, and the kind of support that only comes from shared practice.",
  },
];

const team = [
  {
    name: 'Elena Vasquez',
    title: 'Co-Founder & CEO',
    bio: 'Former product lead at a major health tech company. Elena left the burnout cycle to build the tool she wished existed during her own wellness journey.',
    initials: 'EV',
    color: 'bg-sage',
  },
  {
    name: 'Daniel Okafor',
    title: 'Co-Founder & CTO',
    bio: 'Full-stack engineer and meditation practitioner. Daniel believes technology should be designed to quiet the mind, not overwhelm it.',
    initials: 'DO',
    color: 'bg-gold',
  },
  {
    name: 'Dr. Amara Singh',
    title: 'Head of Wellness Science',
    bio: 'Clinical psychologist and researcher specializing in digital behavior. Amara ensures every Zentrify feature is grounded in real science.',
    initials: 'AS',
    color: 'bg-sand-dark',
  },
];

const press = [
  'Wellness Weekly',
  'TechCrunch',
  'Mindful Magazine',
  'The Verge',
  'Fast Company',
];

export default function About() {
  return (
    <>
      <SEOHead
        title="About"
        description="Zentrify believes technology should serve life, not replace it. Learn about our mission, values, and the team building the future of digital wellness."
      />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl sm:text-5xl text-charcoal leading-tight"
          >
            We Believe Technology Should Serve Life — Not Replace It
          </motion.h1>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-3xl text-charcoal mb-6">Our Mission</h2>
            <p className="font-body text-warmgray leading-relaxed mb-4">
              We started Zentrify because we were tired of choosing between productivity and
              peace of mind. Every wellness app wanted us to meditate more. Every productivity
              app wanted us to optimize harder. Nothing brought the two together in a way that
              felt human.
            </p>
            <p className="font-body text-warmgray leading-relaxed">
              Our mission is to build a digital ecosystem where focus, rest, reflection, and
              growth coexist naturally. We don't believe you need to choose between getting
              things done and taking care of yourself. We believe the two are inseparable — and
              we're building the tools to prove it.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-3xl text-charcoal text-center mb-12">Core Values</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center text-sage mb-4">
                  {v.icon}
                </div>
                <h3 className="font-display text-xl text-charcoal mb-2">{v.title}</h3>
                <p className="font-body text-warmgray leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founding Story */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-3xl text-charcoal mb-6">Our Story</h2>
            <p className="font-body text-warmgray leading-relaxed">
              Zentrify was born in 2024 from a shared realization between Elena and Daniel:
              the tools meant to help us were making things worse. Notification-heavy habit
              trackers created anxiety. Meditation apps gamified inner peace. Productivity
              systems turned every waking hour into something to optimize. They envisioned
              something different — a platform built on the science of well-being, designed
              with the care of a trusted coach, and engineered with the simplicity of the best
              consumer technology. They brought in Dr. Amara Singh to ensure every feature was
              grounded in evidence, and together the three of them built the first version of
              Zentrify in a quiet co-working space in Portland, Oregon. Today, Zentrify serves
              over 12,000 people in 40 countries — and they're just getting started.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-20 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-3xl text-charcoal text-center mb-12">The Team</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {team.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm text-center"
              >
                <div
                  className={`w-20 h-20 rounded-full ${t.color} flex items-center justify-center mx-auto mb-4`}
                >
                  <span className="text-white text-xl font-body font-semibold">
                    {t.initials}
                  </span>
                </div>
                <h3 className="font-display text-xl text-charcoal">{t.name}</h3>
                <p className="font-body text-sm text-sage font-semibold mb-3">{t.title}</p>
                <p className="font-body text-sm text-warmgray leading-relaxed">{t.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Press */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-body text-sm font-semibold text-warmgray uppercase tracking-wider mb-8">
            As Seen In
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {press.map((name) => (
              <span
                key={name}
                className="font-display text-xl md:text-2xl text-charcoal/30"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
