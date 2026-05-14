import { motion } from 'motion/react';

const steps = [
  {
    number: "01",
    title: "Connect Sources",
    description: "Sync your Strava, Garmin, or Apple Health data seamlessly via OAuth."
  },
  {
    number: "02",
    title: "Normalize Signals",
    description: "We normalize disparate physiological data into a unified performance baseline."
  },
  {
    number: "03",
    title: "Pattern Detection",
    description: "Our algorithms detect early markers of overtraining and behavioral fatigue."
  },
  {
    number: "04",
    title: "Daily Protocol",
    description: "Receive actionable insights on readiness, recovery, and volume adjustments."
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">How it works</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            A systematic approach to cognitive and physical endurance management.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 border-l border-white/5 relative group"
            >
              <span className="text-5xl font-display font-bold text-white/5 absolute -top-4 left-4 group-hover:text-green-500/10 transition-colors">
                {step.number}
              </span>
              <h3 className="text-white font-bold text-xl mb-4 relative z-10">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed relative z-10">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
