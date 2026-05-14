import { Link } from 'react-router-dom';
import { Activity } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center group-hover:bg-green-400 transition-colors">
              <Activity className="text-black w-6 h-6" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">RunnerMind</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm text-gray-400 hover:text-white transition-colors">What is it</a>
            <a href="#how-it-works" className="text-sm text-gray-400 hover:text-white transition-colors">How it works</a>
            <a href="#data-sources" className="text-sm text-gray-400 hover:text-white transition-colors">Data</a>
            <a href="#privacy" className="text-sm text-gray-400 hover:text-white transition-colors">Privacy</a>
            <a href="#contact" className="text-sm text-gray-400 hover:text-white transition-colors">Contact</a>
          </div>

          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a 
                href="#beta"
                className="bg-white text-black px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors"
              >
                Join Beta
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </nav>
  );
}
