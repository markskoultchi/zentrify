import { motion } from 'framer-motion';
import SEOHead from '../components/ui/SEOHead';

export default function Terms() {
  return (
    <>
      <SEOHead
        title="Terms of Service"
        description="Zentrify's terms of service. Please read these terms carefully before using our platform."
      />

      <section className="pt-32 pb-20 md:pt-40 bg-cream min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display text-4xl text-charcoal mb-8"
          >
            Terms of Service
          </motion.h1>
          <p className="font-body text-sm text-warmgray mb-8">
            Last updated: January 1, 2026
          </p>

          <div className="space-y-8 font-body text-warmgray leading-relaxed">
            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">1. Acceptance of Terms</h2>
              <p>
                By accessing or using Zentrify, you agree to be bound by these Terms of Service.
                If you do not agree to these terms, please do not use our service. These terms
                apply to all users, including visitors, registered users, and subscribers.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">2. Description of Service</h2>
              <p>
                Zentrify provides a digital wellness platform including daily wellness rituals,
                focus tools, journaling, community features, and analytics. The service is
                provided "as is" and we continually work to improve and expand our offerings.
                Specific features may vary by subscription tier.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">3. User Accounts</h2>
              <p>
                You are responsible for maintaining the confidentiality of your account credentials
                and for all activity that occurs under your account. You must provide accurate
                information when creating an account and keep it up to date. You must be at least
                16 years of age to use Zentrify.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">4. Subscription & Billing</h2>
              <p>
                Paid subscriptions are billed on a monthly or annual basis depending on your
                selected plan. You may cancel at any time through your account settings.
                Cancellations take effect at the end of the current billing period. We offer a
                30-day money-back guarantee on all paid plans.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">5. User Content</h2>
              <p>
                You retain ownership of all content you create within Zentrify, including journal
                entries, notes, and community posts. By posting content in community spaces, you
                grant Zentrify a limited license to display that content to other community
                members. Private content (journal entries, personal data) is never shared.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">6. Acceptable Use</h2>
              <p>
                You agree to use Zentrify in accordance with all applicable laws and in a manner
                respectful to other community members. You may not use the service to harass,
                spam, or distribute harmful content. We reserve the right to suspend accounts
                that violate these guidelines.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">7. Disclaimer</h2>
              <p>
                Zentrify is a wellness tool, not a medical device or healthcare service. Our
                content and features are for informational and self-improvement purposes only.
                They do not constitute medical advice, diagnosis, or treatment. Always consult
                a qualified healthcare provider for medical concerns.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">8. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, Zentrify shall not be liable for any
                indirect, incidental, or consequential damages arising from your use of the
                service. Our total liability shall not exceed the amount you paid for the
                service in the twelve months preceding the claim.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">9. Changes to Terms</h2>
              <p>
                We may update these terms from time to time. Material changes will be communicated
                via email at least 30 days in advance. Continued use of the service after changes
                take effect constitutes acceptance of the revised terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl text-charcoal mb-3">10. Contact</h2>
              <p>
                For questions about these terms, contact us at{' '}
                <a href="mailto:legal@zentrify.com" className="text-sage hover:text-sage-dark">
                  legal@zentrify.com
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
