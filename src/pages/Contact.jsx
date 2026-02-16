import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, Instagram, Linkedin, Twitter, MapPin, CheckCircle } from 'lucide-react';
import SEOHead from '../components/ui/SEOHead';
import Button from '../components/ui/Button';

const subjects = [
  'General Inquiry',
  'Billing',
  'Partnership',
  'Press',
  'Technical Support',
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async () => {
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
  };

  return (
    <>
      <SEOHead
        title="Contact"
        description="Get in touch with the Zentrify team. We typically respond within 24 hours."
      />

      <section className="pt-32 pb-20 md:pt-40 bg-cream min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl sm:text-5xl text-charcoal mb-4"
          >
            Get in Touch
          </motion.h1>
          <p className="font-body text-warmgray text-lg mb-12">
            We'd love to hear from you. Send us a message and we'll respond promptly.
          </p>

          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-2xl p-8 shadow-sm text-center"
                >
                  <CheckCircle size={48} className="text-sage mx-auto mb-4" />
                  <h2 className="font-display text-2xl text-charcoal mb-2">Message Sent</h2>
                  <p className="font-body text-warmgray">
                    Thank you for reaching out. We'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="bg-white rounded-2xl p-6 md:p-8 shadow-sm space-y-5"
                  noValidate
                >
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-body text-sm font-semibold text-charcoal mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      {...register('name', { required: 'Name is required' })}
                      className="w-full px-4 py-3 rounded-lg border border-sand font-body text-sm text-charcoal placeholder-warmgray focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage"
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="mt-1 font-body text-xs text-red-500">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-body text-sm font-semibold text-charcoal mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: 'Please enter a valid email',
                        },
                      })}
                      className="w-full px-4 py-3 rounded-lg border border-sand font-body text-sm text-charcoal placeholder-warmgray focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage"
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 font-body text-xs text-red-500">{errors.email.message}</p>
                    )}
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="block font-body text-sm font-semibold text-charcoal mb-1.5"
                    >
                      Subject
                    </label>
                    <select
                      id="subject"
                      {...register('subject', { required: 'Please select a subject' })}
                      className="w-full px-4 py-3 rounded-lg border border-sand font-body text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a topic
                      </option>
                      {subjects.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p className="mt-1 font-body text-xs text-red-500">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block font-body text-sm font-semibold text-charcoal mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      {...register('message', {
                        required: 'Message is required',
                        minLength: {
                          value: 20,
                          message: 'Please write at least 20 characters',
                        },
                      })}
                      className="w-full px-4 py-3 rounded-lg border border-sand font-body text-sm text-charcoal placeholder-warmgray focus:outline-none focus:ring-2 focus:ring-sage/50 focus:border-sage resize-none"
                      placeholder="How can we help?"
                    />
                    {errors.message && (
                      <p className="mt-1 font-body text-xs text-red-500">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </div>

            {/* Info sidebar */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <p className="font-body text-sm text-warmgray mb-4">
                  We typically respond within 24 hours.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Mail size={18} className="text-sage" />
                    <a
                      href="mailto:hello@zentrify.com"
                      className="font-body text-sm text-charcoal hover:text-sage transition-colors"
                    >
                      hello@zentrify.com
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <p className="font-body text-sm font-semibold text-charcoal mb-3">Follow Us</p>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, label: 'Instagram' },
                    { icon: Linkedin, label: 'LinkedIn' },
                    { icon: Twitter, label: 'Twitter' },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href="#"
                      aria-label={s.label}
                      className="w-10 h-10 rounded-full bg-sage/10 text-sage flex items-center justify-center hover:bg-sage hover:text-white transition-colors"
                    >
                      <s.icon size={18} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="rounded-2xl bg-gradient-to-br from-sage/10 to-sand/20 h-48 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={24} className="text-sage mx-auto mb-2" />
                  <p className="font-body text-sm text-warmgray">Portland, Oregon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
