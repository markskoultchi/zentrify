import { motion } from 'framer-motion';
import SEOHead from '../components/ui/SEOHead';

export default function Privacy() {
  return (
    <>
      <SEOHead
        title="Privacy Policy"
        description="Zentrify's privacy policy. Learn how we collect, use, and protect your personal data."
      />

      <section className="pt-32 pb-20 md:pt-40 bg-cream min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl text-charcoal mb-8"
          >
            Privacy Policy
          </motion.h1>
          <p className="font-body text-sm text-warmgray mb-8">
            Last updated: January 1, 2026
          </p>

          <div className="space-y-8 font-body text-warmgray leading-relaxed">
            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">1. Information We Collect</h2>
              <p>
                We collect information you provide directly, such as your name, email address, and
                account preferences when you create an account. We also collect usage data including
                how you interact with Zentrify features, session durations, and feature preferences.
                We do not collect biometric data, health records, or any information from third-party
                apps on your device.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">2. How We Use Your Information</h2>
              <p>
                Your data is used exclusively to provide and improve the Zentrify service. This
                includes personalizing your wellness routines, generating analytics insights, and
                improving our features based on aggregate usage patterns. We never sell your data
                to third parties. We never use your data for advertising. Your journal entries
                are end-to-end encrypted and cannot be read by our team.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">3. Data Storage & Security</h2>
              <p>
                All data is stored on encrypted servers in the United States. We use
                industry-standard security practices including TLS encryption in transit, AES-256
                encryption at rest, and regular security audits. Journal entries receive additional
                end-to-end encryption, meaning only you can access their contents.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">4. Your Rights</h2>
              <p>
                You have the right to access, export, or delete all of your data at any time
                through your account settings. Upon account deletion, all personal data is
                permanently removed from our systems within 30 days. We comply with GDPR, CCPA,
                and other applicable privacy regulations.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">5. Cookies & Tracking</h2>
              <p>
                We use essential cookies to maintain your session and preferences. We do not use
                third-party tracking cookies, advertising pixels, or analytics services that share
                data with external parties. Our analytics are first-party only and anonymized.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">6. Changes to This Policy</h2>
              <p>
                We will notify you of any material changes to this privacy policy via email and
                in-app notification at least 30 days before changes take effect. Continued use of
                Zentrify after the effective date constitutes acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">7. Contact Us</h2>
              <p>
                If you have questions about this privacy policy or your data, contact us at{' '}
                <a href="mailto:privacy@zentrify.com" className="text-sage hover:text-sage-dark">
                  privacy@zentrify.com
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
