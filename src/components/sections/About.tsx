import { ShieldCheck, Zap, Brain } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">
              Intelligence above <br /> the tracking layer.
            </h2>
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                RunnerMind isn't another tracking app. We don't replace Strava, Garmin, or Apple Health — we complete them.
              </p>
              <p>
                While trackers capture what happened, RunnerMind explains what it means for your next 24 hours. We act as a layer of cognitive intelligence that sits above your raw data silos.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-8 bg-white/5 rounded-3xl border border-white/5">
              <Brain className="w-10 h-10 text-green-500 mb-6" />
              <h3 className="text-white font-bold text-xl mb-3">Cognitive Focus</h3>
              <p className="text-gray-500 text-sm">Beyond heart rate. We analyze behavioral fatigue and mental load.</p>
            </div>
            <div className="p-8 bg-white/5 rounded-3xl border border-white/5">
              <Zap className="w-10 h-10 text-blue-500 mb-6" />
              <h3 className="text-white font-bold text-xl mb-3">Instant Insights</h3>
              <p className="text-gray-500 text-sm">Clear decisions. No complex charts to interpret, just protocols.</p>
            </div>
            <div className="p-8 bg-white/5 rounded-3xl border border-white/5 sm:col-span-2">
              <ShieldCheck className="w-10 h-10 text-purple-500 mb-6" />
              <h3 className="text-white font-bold text-xl mb-3">Scientific Protocols</h3>
              <p className="text-gray-500 text-sm">Derived from elite performance standards and behavioral psychology applied to endurance sports.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
