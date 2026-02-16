import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEOHead from '../components/ui/SEOHead';
import Badge from '../components/ui/Badge';
import { blogPosts } from '../data/blogPosts';

const categories = ['All', 'Mindfulness', 'Focus', 'Digital Wellness', 'Routines', 'Nutrition'];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? blogPosts
      : blogPosts.filter((p) => p.category === activeCategory);

  const featured = filtered.find((p) => p.featured) || filtered[0];
  const rest = filtered.filter((p) => p.id !== featured?.id);

  return (
    <>
      <SEOHead
        title="Blog"
        description="Insights on digital wellness, focus, mindfulness, and intentional living from the Zentrify Journal."
      />

      <section className="pt-32 pb-8 md:pt-40 md:pb-12 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl sm:text-5xl text-charcoal mb-4"
          >
            The Zentrify Journal
          </motion.h1>
          <p className="font-body text-warmgray text-lg mb-8">
            Ideas and insights for living with more intention.
          </p>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full font-body text-sm transition-colors duration-200 ${
                  activeCategory === cat
                    ? 'bg-sage text-white'
                    : 'bg-white text-warmgray hover:bg-sage/10 hover:text-sage'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured post */}
          {featured && (
            <Link to={`/blog/${featured.slug}`} className="group block mb-12">
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="h-64 bg-gradient-to-br from-sage/15 to-sand/25" />
                <div className="p-6 md:p-8">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <Badge>{featured.category}</Badge>
                    <span className="font-body text-xs text-warmgray">{featured.date}</span>
                    <span className="font-body text-xs text-warmgray">{featured.readTime}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl text-charcoal group-hover:text-sage transition-colors mb-3">
                    {featured.title}
                  </h2>
                  <p className="font-body text-warmgray leading-relaxed max-w-3xl">
                    {featured.excerpt}
                  </p>
                  <p className="font-body text-sm text-sage font-semibold mt-4">
                    Read More &rarr;
                  </p>
                </div>
              </motion.article>
            </Link>
          )}

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rest.map((post) => (
              <Link key={post.id} to={`/blog/${post.slug}`} className="group">
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 h-full"
                >
                  <div className="h-40 bg-gradient-to-br from-sage/10 to-sand/20" />
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge>{post.category}</Badge>
                      <span className="font-body text-xs text-warmgray">{post.readTime}</span>
                    </div>
                    <h3 className="font-display text-lg text-charcoal group-hover:text-sage transition-colors mb-2">
                      {post.title}
                    </h3>
                    <p className="font-body text-sm text-warmgray line-clamp-2">{post.excerpt}</p>
                    <p className="font-body text-xs text-warmgray mt-3">
                      {post.date} &middot; {post.author}
                    </p>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center font-body text-warmgray py-12">
              No posts in this category yet. Check back soon.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
