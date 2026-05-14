import { Mail } from 'lucide-react';

export default function BetaSection() {
  return (
    <section id="beta" className="py-24 border-t border-white/5 bg-gradient-to-b from-[#050505] to-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">
            Closed Supervised <br /> Beta Phase.
          </h2>
          <p className="text-gray-400 text-xl mb-12 leading-relaxed">
            We are currently in a restricted beta phase. We are onboarding athletes in small cohorts to ensure our algorithms provide the highest level of accuracy and safety.
          </p>
          
          <div className="inline-flex flex-col md:flex-row items-center gap-6 p-2 bg-white/5 border border-white/10 rounded-full pl-8 pr-2">
            <span className="text-gray-400 font-medium whitespace-nowrap">Join the waitlist for the next cohort</span>
            <a 
              href="mailto:runnermindlab@gmail.com?subject=Beta Waitlist Request"
              className="w-full md:w-auto bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
            >
              Apply now
            </a>
          </div>
          
          <div id="contact" className="mt-32">
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-600 mb-8">Contact Our Lab</h3>
            <div className="flex flex-col items-center gap-4">
              <a 
                href="mailto:runnermindlab@gmail.com" 
                className="text-2xl md:text-4xl font-display font-bold hover:text-green-500 transition-colors flex items-center gap-4 group"
              >
                runnermindlab@gmail.com
                <Mail className="w-8 h-8 opacity-20 group-hover:opacity-100 transition-opacity" />
              </a>
              <p className="text-gray-500 text-sm">Based in our cognitive research lab for endurance sports.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
