import { 
  Smartphone, 
  Watch, 
  FileJson, 
  CheckCircle2 
} from 'lucide-react';

const sources = [
  { name: "Strava", icon: <Activity className="w-5 h-5" />, status: "Live" },
  { name: "Garmin", icon: <Watch className="w-5 h-5" />, status: "Beta" },
  { name: "Apple Health", icon: <Smartphone className="w-5 h-5" />, status: "Beta" },
  { name: "Health Connect", icon: <Smartphone className="w-5 h-5" />, status: "Live" },
  { name: "CSV Import", icon: <FileJson className="w-5 h-5" />, status: "Live" },
  { name: "Manual Logs", icon: <CheckCircle2 className="w-5 h-5" />, status: "Live" }
];

import { Activity } from 'lucide-react';

export default function DataSources() {
  return (
    <section id="data-sources" className="py-24 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">
              A Unified Data <br /> Architecture.
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Stop checking five different apps to understand your status. RunnerMind aggregates signals from the leading athlete hardware and software ecosystems.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-sm text-gray-400">
                Automatic Sync
              </div>
              <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-sm text-gray-400">
                End-to-end Encryption
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {sources.map((source, i) => (
              <div key={i} className="p-6 bg-[#050505] border border-white/5 rounded-2xl flex flex-col items-center justify-center text-center group hover:border-green-500/30 transition-colors">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-500/10 transition-colors">
                  {source.icon}
                </div>
                <span className="text-white font-bold text-sm mb-1">{source.name}</span>
                <span className="text-[10px] uppercase font-bold text-gray-600 tracking-widest">{source.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
