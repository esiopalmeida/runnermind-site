import { Link } from 'react-router-dom';
import { Activity, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">
                <Activity className="text-black w-5 h-5" />
              </div>
              <span className="font-display font-bold text-lg">RunnerMind</span>
            </Link>
            <p className="text-gray-500 text-sm max-w-xs">
              Cognitive Performance OS for endurance athletes. Transforming training signals into clear daily decisions.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Product</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-500 hover:text-white text-sm transition-colors">About</a></li>
              <li><a href="#how-it-works" className="text-gray-500 hover:text-white text-sm transition-colors">How it works</a></li>
              <li><a href="#beta" className="text-gray-500 hover:text-white text-sm transition-colors">Closed Beta</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Legal</h3>
            <ul className="space-y-2">
              <li><Link to="/privacy" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-gray-500 hover:text-white text-sm transition-colors">Terms of Use</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} RunnerMind Lab. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="mailto:runnermindlab@gmail.com" className="text-gray-500 hover:text-white transition-colors flex items-center gap-2 text-sm">
              <Mail className="w-4 h-4" />
              runnermindlab@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
