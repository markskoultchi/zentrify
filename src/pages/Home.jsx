import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Zap,
  Brain,
  CalendarOff,
  BookOpen,
  Users,
  BarChart3,
  Star,
  ShieldCheck,
  Ban,
  RefreshCw,
  Frown,
  Shuffle,
  Gauge,
  Sparkles,
  Target,
  Clock,
} from 'lucide-react';
import SEOHead from '../components/ui/SEOHead';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import NewsletterSignup from '../components/ui/NewsletterSignup';
import { blogPosts } from '../data/blogPosts';
import Badge from '../components/ui/Badge';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const features = [
  { icon: <Clock size={24} />, title: 'Daily Wellness Rituals', desc: 'Guided morning/evening routines tailored to your energy level.' },
  { icon: <Brain size={24} />, title: 'Focus Flow Engine', desc: 'AI-powered deep work sessions with adaptive Pomodoro intervals.' },
  { icon: <CalendarOff size={24} />, title: 'Digital Detox Planner', desc: 'Schedule and protect your offline time with smart notifications.' },
  { icon: <BookOpen size={24} />, title: 'Mind-Body Journal', desc: 'Integrated journaling with mood tracking and pattern insights.' },
  { icon: <Users size={24} />, title: 'Community Circles', desc: 'Accountability groups with shared intentions and gentle nudges.' },
  { icon: <BarChart3 size={24} />, title: 'Wellness Analytics', desc: 'Beautiful dashboards showing your balance across all life domains.' },
];

const problems = [
  { icon: <Frown size={24} />, title: 'Digital Overwhelm', desc: 'Endless notifications, tabs, and feeds stealing your peace of mind.' },
  { icon: <Shuffle size={24} />, title: 'Scattered Routines', desc: 'Five different apps for habits that never seem to stick together.' },
  { icon: <Gauge size={24} />, title: 'Productivity Guilt', desc: 'The constant feeling that you should be doing more, better, faster.' },
];

const solutions = [
  { icon: <Sparkles size={24} />, title: 'Intentional Focus', desc: 'Curated tools that protect your attention instead of exploiting it.' },
  { icon: <Target size={24} />, title: 'Unified Practice', desc: 'One ecosystem that connects your rituals into a coherent daily flow.' },
  { icon: <RefreshCw size={24} />, title: 'Balanced Growth', desc: 'Progress measured in well-being, not just output and hustle.' },
];

const testimonials = [
  { name: 'Maya R.', role: 'Marketing Director', initials: 'MR', color: 'bg-sage', quote: 'Zentrify gave me back my Sunday mornings. I went from anxious scrolling to genuine rest.' },
  { name: 'James T.', role: 'Freelance Designer', initials: 'JT', color: 'bg-gold', quote: 'The Focus Flow feature alone is worth it. My deep work output doubled in 3 weeks.' },
  { name: 'Priya S.', role: 'Therapist', initials: 'PS', color: 'bg-sand-dark', quote: 'I finally feel like my phone works for me, not against me.' },
];

export default function Home() {
  const previewPosts = blogPosts.slice(0, 3);

  return (
    <>
      <SEOHead
        title="Find Your Center. Live with Intention."
        description="Zentrify is a holistic digital wellness ecosystem that helps you reclaim focus, reduce digital overwhelm, and build daily rituals that actually stick."
      />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cream">
        {/* Background organic shape */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-sage/10 to-sand/20 blur-3xl" />
          <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-sand/15 to-sage/10 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center pt-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-charcoal leading-tight"
          >
            Find Your Center.
            <br />
            Live with Intention.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-6 font-body text-lg sm:text-xl text-warmgray max-w-2xl mx-auto leading-relaxed"
          >
            Zentrify is a holistic digital wellness ecosystem that helps you reclaim focus,
            reduce digital overwhelm, and build daily rituals that actually stick.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/pricing">
              <Button size="lg">Start Your Journey</Button>
            </Link>
            <Link to="/features">
              <Button variant="ghost" size="lg">
                See How It Works
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-white border-y border-sand/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-center">
            <div className="flex items-center gap-2">
              <span className="font-body text-sm text-charcoal font-semibold">
                Trusted by 12,000+ wellness seekers
              </span>
              <div className="flex items-center gap-0.5 text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <span className="font-body text-sm text-warmgray">4.9/5 from 2,400+ reviews</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex items-center gap-1.5 text-warmgray">
                <ShieldCheck size={16} className="text-sage" />
                <span className="font-body text-xs font-medium">HIPAA-Aware Design</span>
              </div>
              <div className="flex items-center gap-1.5 text-warmgray">
                <Ban size={16} className="text-sage" />
                <span className="font-body text-xs font-medium">No Ads. Ever.</span>
              </div>
              <div className="flex items-center gap-1.5 text-warmgray">
                <RefreshCw size={16} className="text-sage" />
                <span className="font-body text-xs font-medium">Cancel Anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem → Solution */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            {/* Problem */}
            <div>
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="font-display text-3xl text-charcoal mb-8"
              >
                The Problem
              </motion.h2>
              <div className="space-y-4">
                {problems.map((p, i) => (
                  <Card key={i} icon={p.icon} heading={p.title}>
                    {p.desc}
                  </Card>
                ))}
              </div>
            </div>

            {/* Solution */}
            <div>
              <motion.h2
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="font-display text-3xl text-sage mb-8"
              >
                The Zentrify Way
              </motion.h2>
              <div className="space-y-4">
                {solutions.map((s, i) => (
                  <Card key={i} icon={s.icon} heading={s.title}>
                    {s.desc}
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Preview */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl sm:text-4xl text-charcoal">
              Everything You Need to Thrive
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <Card key={i} icon={f.icon} heading={f.title}>
                {f.desc}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display text-3xl sm:text-4xl text-charcoal text-center mb-16"
          >
            What People Are Saying
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center`}
                  >
                    <span className="text-white text-sm font-body font-semibold">
                      {t.initials}
                    </span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-semibold text-charcoal">{t.name}</p>
                    <p className="font-body text-xs text-warmgray">{t.role}</p>
                  </div>
                </div>
                <p className="font-body text-warmgray leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-display text-3xl text-charcoal">From the Zentrify Journal</h2>
            <Link
              to="/blog"
              className="font-body text-sm text-sage hover:text-sage-dark font-semibold transition-colors"
            >
              Read More &rarr;
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {previewPosts.map((post) => (
              <Link key={post.id} to={`/blog/${post.slug}`} className="group">
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5 }}
                  className="bg-cream rounded-2xl overflow-hidden hover:shadow-md transition-shadow duration-300"
                >
                  <div className="h-40 bg-gradient-to-br from-sage/20 to-sand/30" />
                  <div className="p-5">
                    <Badge>{post.category}</Badge>
                    <h3 className="font-display text-lg text-charcoal mt-2 mb-2 group-hover:text-sage transition-colors">
                      {post.title}
                    </h3>
                    <p className="font-body text-sm text-warmgray line-clamp-2">{post.excerpt}</p>
                    <p className="font-body text-xs text-warmgray mt-3">
                      {post.readTime} &middot; {post.author}
                    </p>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-sage py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl sm:text-4xl text-cream mb-4">
            Ready to Find Your Center?
          </h2>
          <p className="font-body text-cream/80 mb-8">
            Join thousands of people building intentional digital lives.
          </p>
          <NewsletterSignup dark />
        </div>
      </section>
    </>
  );
}
