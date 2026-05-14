import { motion } from 'motion/react';
import { useEffect } from 'react';

export default function TermsOfUse() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-24 px-4 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-8">Terms of Use</h1>
          <p className="text-gray-500 mb-12">Last updated: May 14, 2026</p>
          
          <div className="prose prose-invert prose-green max-w-none space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-400">
                By accessing RunnerMind, you agree to bound by these Terms of Use and our Privacy Policy. If you do not agree, you must not use the service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Beta Usage</h2>
              <p className="text-gray-400">
                RunnerMind is currently in a "Closed Beta" phase. The service is provided "AS IS" and "AS AVAILABLE" for testing purposes. We do not guarantee 100% uptime or absolute accuracy of insights during this phase.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. Not Medical Advice</h2>
              <p className="text-gray-400 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-200">
                <strong>CRITICAL:</strong> RunnerMind is a performance tool, NOT a medical device. The insights, protocols, and readiness scores generated are for informational purposes only and do not constitute medical advice. Always consult with a physician before starting any new training or recovery protocol.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. User Responsibilities</h2>
              <p className="text-gray-400">
                You are responsible for the accuracy of manual logs and for maintaining the security of your connected provider accounts. You agree not to use the service for any illegal or unauthorized purpose.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Intellectual Property</h2>
              <p className="text-gray-400">
                The RunnerMind name, logo, normalization algorithms, and cognitive performance models are the exclusive property of RunnerMind Lab.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Limitation of Liability</h2>
              <p className="text-gray-400">
                RunnerMind Lab shall not be liable for any injury, loss, or damage resulting from the use of the service or the interpretation of generated training protocols.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">7. Contact</h2>
              <p className="text-gray-400">
                For legal inquiries: <a href="mailto:runnermindlab@gmail.com" className="text-green-500 font-bold">runnermindlab@gmail.com</a>
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
