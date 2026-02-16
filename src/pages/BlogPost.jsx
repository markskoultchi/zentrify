import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Twitter, Linkedin, Link2, ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';
import SEOHead from '../components/ui/SEOHead';
import Badge from '../components/ui/Badge';
import { blogPosts } from '../data/blogPosts';

export default function BlogPost() {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);

  const post = blogPosts.find((p) => p.slug === slug);

  const relatedPosts = post
    ? blogPosts
        .filter((p) => p.category === post.category && p.id !== post.id)
        .slice(0, 2)
    : [];

  // If no related in same category, fill with other posts
  const related =
    relatedPosts.length > 0
      ? relatedPosts
      : blogPosts.filter((p) => p.id !== post?.id).slice(0, 2);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="pt-40 pb-20 text-center bg-cream min-h-screen">
        <h1 className="font-display text-3xl text-charcoal mb-4">Post Not Found</h1>
        <Link to="/blog" className="font-body text-sage hover:text-sage-dark">
          &larr; Back to Blog
        </Link>
      </div>
    );
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const twitterUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`;
  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;

  return (
    <>
      <SEOHead title={post.title} description={post.excerpt} />

      <article className="pt-32 md:pt-40 pb-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Main Content */}
            <div className="flex-1 max-w-3xl">
              <Link
                to="/blog"
                className="inline-flex items-center gap-1 font-body text-sm text-sage hover:text-sage-dark mb-6 transition-colors"
              >
                <ArrowLeft size={16} />
                Back to Blog
              </Link>

              {/* Header */}
              <motion.header
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Badge className="mb-4">{post.category}</Badge>
                <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-charcoal leading-tight mb-4">
                  {post.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 font-body text-sm text-warmgray mb-8">
                  <span>{post.author}</span>
                  <span>&middot;</span>
                  <span>{post.date}</span>
                  <span>&middot;</span>
                  <span>{post.readTime}</span>
                </div>
              </motion.header>

              {/* Hero placeholder */}
              <div className="h-64 md:h-80 rounded-2xl bg-gradient-to-br from-sage/15 to-sand/25 mb-10" />

              {/* Article body */}
              <div className="prose-container">
                {post.content?.map((section, i) => (
                  <div key={i} className="mb-8">
                    <h2
                      id={`section-${i}`}
                      className="font-display text-2xl text-charcoal mb-3 scroll-mt-24"
                    >
                      {section.heading}
                    </h2>
                    <p className="font-body text-warmgray leading-relaxed">{section.text}</p>
                  </div>
                ))}
              </div>

              {/* Share */}
              <div className="border-t border-sand/30 pt-8 mt-12">
                <p className="font-body text-sm font-semibold text-charcoal mb-4">
                  Share this article
                </p>
                <div className="flex gap-3">
                  <a
                    href={twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-sage/10 text-sage flex items-center justify-center hover:bg-sage hover:text-white transition-colors"
                    aria-label="Share on Twitter"
                  >
                    <Twitter size={18} />
                  </a>
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-sage/10 text-sage flex items-center justify-center hover:bg-sage hover:text-white transition-colors"
                    aria-label="Share on LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <button
                    onClick={handleCopyLink}
                    className="w-10 h-10 rounded-full bg-sage/10 text-sage flex items-center justify-center hover:bg-sage hover:text-white transition-colors"
                    aria-label="Copy link"
                  >
                    <Link2 size={18} />
                  </button>
                  {copied && (
                    <span className="font-body text-sm text-sage self-center">Copied!</span>
                  )}
                </div>
              </div>
            </div>

            {/* Sidebar — Table of Contents */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-28">
                <h4 className="font-body text-xs font-semibold text-warmgray uppercase tracking-wider mb-4">
                  Table of Contents
                </h4>
                <nav>
                  <ul className="space-y-2">
                    {post.content?.map((section, i) => (
                      <li key={i}>
                        <a
                          href={`#section-${i}`}
                          className="font-body text-sm text-warmgray hover:text-sage transition-colors block py-1"
                        >
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </aside>
          </div>

          {/* Related Posts */}
          {related.length > 0 && (
            <section className="mt-20 border-t border-sand/30 pt-12">
              <h3 className="font-display text-2xl text-charcoal mb-8">Related Posts</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {related.map((rp) => (
                  <Link key={rp.id} to={`/blog/${rp.slug}`} className="group">
                    <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className="h-40 bg-gradient-to-br from-sage/10 to-sand/20" />
                      <div className="p-5">
                        <Badge>{rp.category}</Badge>
                        <h4 className="font-display text-lg text-charcoal mt-2 mb-2 group-hover:text-sage transition-colors">
                          {rp.title}
                        </h4>
                        <p className="font-body text-sm text-warmgray line-clamp-2">
                          {rp.excerpt}
                        </p>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
