import { motion } from 'motion/react';
import { useEffect } from 'react';

export default function PrivacyPolicy() {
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
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-8">Privacy Policy</h1>
          <p className="text-gray-500 mb-12">Last updated: May 14, 2026</p>
          
          <div className="prose prose-invert prose-green max-w-none space-y-12">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Overview</h2>
              <p className="text-gray-400">
                RunnerMind ("we", "us", or "our") is committed to protecting the privacy of endurance athletes. This policy explains how we collect, use, and safeguard personal data and physiological signals when you use our cognitive performance operating system.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Data We Collect</h2>
              <div className="space-y-4">
                <p className="text-gray-400 font-bold">A. Authorized Provider Data:</p>
                <p className="text-gray-400">
                  When you connect data sources (Strava, Garmin, Apple Health, Health Connect), we collect physiological and activity data including but not limited to: Heart Rate, GPS activities, Sleep stages, HRV (Heart Rate Variability), and Volume metrics.
                </p>
                <p className="text-gray-400 font-bold">B. Behavioral Signals:</p>
                <p className="text-gray-400">
                  Manual check-ins regarding subjective fatigue, mood, and cognitive perceived load.
                </p>
                <p className="text-gray-400 font-bold">C. Device Information:</p>
                <p className="text-gray-400">
                  Technical data about the device used to access the service, IP address, and platform version.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. How We Use Data</h2>
              <ul className="list-disc pl-6 text-gray-400 space-y-2">
                <li>To generate personalized readiness and recovery protocols.</li>
                <li>To detect patterns of behavioral fatigue and overtraining.</li>
                <li>To provide cognitive performance insights specifically for endurance contexts.</li>
                <li>To improve our proprietary normalization algorithms.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Data Security</h2>
              <p className="text-gray-400">
                Data is encrypted in transit and at rest. Access to raw biological data is restricted to automated processing systems necessary for generating insights. We do not sell athlete data to third parties, insurance companies, or advertising networks.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Your Controls</h2>
              <p className="text-gray-400">
                You can revoke access to any data source at any time through the provider's OAuth settings or our interface. You have the right to request comprehensive deletion of all stored data associated with your profile by contacting runnermindlab@gmail.com.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Contact</h2>
              <p className="text-gray-400">
                For privacy-related inquiries, contact us at: <a href="mailto:runnermindlab@gmail.com" className="text-green-500 font-bold">runnermindlab@gmail.com</a>
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
