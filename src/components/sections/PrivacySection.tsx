import { Lock, ShieldCheck, Database, Trash2 } from 'lucide-react';

export default function PrivacySection() {
  return (
    <section id="privacy" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/[0.02] border border-white/5 rounded-[40px] overflow-hidden p-8 md:p-16">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">
              Privacy as a <br /> Performance Metric.
            </h2>
            <p className="text-gray-400 text-lg mb-12">
              Your physiological data is the most personal information you own. We treat it with the same discipline you apply to your training.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="flex gap-4">
                <div className="mt-1"><Lock className="w-6 h-6 text-green-500" /></div>
                <div>
                  <h3 className="text-white font-bold mb-2">OAuth-Based Access</h3>
                  <p className="text-gray-500 text-sm">We only access data you explicitly authorize. You maintain full control through your provider's dashboard.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="mt-1"><ShieldCheck className="w-6 h-6 text-blue-500" /></div>
                <div>
                  <h3 className="text-white font-bold mb-2">No Data Resale</h3>
                  <p className="text-gray-500 text-sm">We are not an ad company. We never sell athlete data to third parties or insurance firms.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="mt-1"><Database className="w-6 h-6 text-purple-500" /></div>
                <div>
                  <h3 className="text-white font-bold mb-2">Internal Insights Only</h3>
                  <p className="text-gray-500 text-sm">Data is processed exclusively to generate your performance and recovery protocols.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="mt-1"><Trash2 className="w-6 h-6 text-red-500" /></div>
                <div>
                  <h3 className="text-white font-bold mb-2">Absolute Deletion</h3>
                  <p className="text-gray-500 text-sm">Revoke access at any time. All stored data is purged upon request, no questions asked.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
