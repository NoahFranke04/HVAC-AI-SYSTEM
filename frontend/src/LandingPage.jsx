import { Link } from 'react-router-dom';
import { Leaf, Zap, BarChart3 } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 tracking-tight">
        AI-Powered HVAC <span className="text-blue-600">Optimization</span>
      </h1>
      <p className="text-xl text-slate-600 max-w-2xl mb-10">
        Save energy, reduce costs, and improve building comfort instantly using our Scikit-Learn powered prediction engine.
      </p>
      <Link to="/dashboard" className="bg-blue-600 text-white text-lg px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition shadow-xl hover:shadow-2xl">
        Try Demo Now
      </Link>
      
      <div className="grid md:grid-cols-3 gap-8 mt-20 max-w-5xl">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <Zap className="w-10 h-10 text-yellow-500 mx-auto mb-4" />
          <h3 className="font-bold text-lg mb-2">Minimize Energy Cost</h3>
          <p className="text-slate-500 text-sm">Our Random Forest model calculates the exact baseline needed to prevent energy waste.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <Leaf className="w-10 h-10 text-green-500 mx-auto mb-4" />
          <h3 className="font-bold text-lg mb-2">Eco & Comfort Modes</h3>
          <p className="text-slate-500 text-sm">Switch between saving the planet or maximizing occupant comfort with a single click.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <BarChart3 className="w-10 h-10 text-blue-500 mx-auto mb-4" />
          <h3 className="font-bold text-lg mb-2">Real-time Analytics</h3>
          <p className="text-slate-500 text-sm">Visualize your estimated savings and system efficiency instantly.</p>
        </div>
      </div>
    </div>
  );
}