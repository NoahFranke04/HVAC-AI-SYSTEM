import { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Settings, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Dashboard() {
  const [inputs, setInputs] = useState({
    temperature: 75,
    humidity: 50,
    square_footage: 2000,
    occupancy: 5,
    hvac_type: 'Central AC',
    mode: 'Eco Mode'
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  // Real-time chart simulation data based on inputs
  const chartData = [
    { time: '6 AM', baseline: inputs.square_footage * 0.02, optimized: inputs.square_footage * 0.015 },
    { time: '12 PM', baseline: inputs.square_footage * 0.035, optimized: inputs.square_footage * 0.022 },
    { time: '6 PM', baseline: inputs.square_footage * 0.03, optimized: inputs.square_footage * 0.018 },
    { time: '12 AM', baseline: inputs.square_footage * 0.015, optimized: inputs.square_footage * 0.01 },
  ];

  // Pointing to your local Flask server URL
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const handlePredict = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/predict`, inputs);
      setResults(res.data);
    } catch (err) {
      console.error("API Error", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    // Auto-predict on initial load
    handlePredict();
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-6 grid md:grid-cols-2 gap-8">
      {/* LEFT PANEL: INPUTS */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-2 mb-6">
          <Settings className="text-blue-600" />
          <h2 className="text-2xl font-bold">Building Parameters</h2>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Current Temp: {inputs.temperature}°F
            </label>
            <input type="range" min="60" max="95" value={inputs.temperature} 
              onChange={(e) => setInputs({...inputs, temperature: e.target.value})}
              className="w-full accent-blue-600" />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Humidity: {inputs.humidity}%
            </label>
            <input type="range" min="20" max="80" value={inputs.humidity} 
              onChange={(e) => setInputs({...inputs, humidity: e.target.value})}
              className="w-full accent-blue-600" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Sq Footage</label>
              <input type="number" value={inputs.square_footage}
                onChange={(e) => setInputs({...inputs, square_footage: e.target.value})}
                className="w-full border p-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Occupancy</label>
              <input type="number" value={inputs.occupancy}
                onChange={(e) => setInputs({...inputs, occupancy: e.target.value})}
                className="w-full border p-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">HVAC Type</label>
              <select value={inputs.hvac_type} onChange={(e) => setInputs({...inputs, hvac_type: e.target.value})}
                className="w-full border p-2 rounded-md outline-none focus:ring-2 focus:ring-blue-500">
                <option>Central AC</option>
                <option>Heat Pump</option>
                <option>Window Unit</option>
                <option>Mini-Split</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">AI Mode</label>
              <select value={inputs.mode} onChange={(e) => setInputs({...inputs, mode: e.target.value})}
                className="w-full border p-2 rounded-md outline-none focus:ring-2 focus:ring-green-500 bg-green-50 text-green-800">
                <option>Eco Mode</option>
                <option>Comfort Mode</option>
              </select>
            </div>
          </div>

          <button onClick={handlePredict} disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-blue-300">
            {loading ? 'Analyzing AI Models...' : 'Optimize HVAC Settings'}
          </button>
        </div>
      </div>

      {/* RIGHT PANEL: RESULTS */}
      <div className="space-y-6">
        {results ? (
          <>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-6 rounded-2xl text-white shadow-lg">
                <p className="text-blue-100 text-sm font-medium mb-1">AI Recommended Target</p>
                <h3 className="text-4xl font-extrabold">{results.recommended_temperature}°F</h3>
                <div className="mt-4 flex items-center text-sm bg-white/20 p-2 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Optimized for {inputs.mode}
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
                <p className="text-slate-500 text-sm font-medium mb-1">Efficiency Score</p>
                <div className="flex items-end gap-2">
                  <h3 className="text-4xl font-extrabold text-green-500">{results.efficiency_score}</h3>
                  <span className="text-slate-400 font-medium mb-1">/ 100</span>
                </div>
              </div>
            </div>

            {/* SCENARIO COMPARISON */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-slate-800">Cost Comparison (Daily)</h3>
                  <span className="text-xs font-bold px-2 py-1 bg-green-100 text-green-700 rounded-full">
                    Saving ~${((inputs.square_footage * 0.04 * 0.15) - results.daily_cost).toFixed(2)}
                  </span>
               </div>
               <div className="flex items-center justify-between mb-2">
                 <span className="text-slate-500 text-sm">Baseline (No AI)</span>
                 <span className="font-bold text-slate-700">${(inputs.square_footage * 0.04 * 0.15).toFixed(2)}</span>
               </div>
               <div className="w-full bg-slate-100 rounded-full h-2 mb-4">
                 <div className="bg-slate-400 h-2 rounded-full" style={{ width: '80%' }}></div>
               </div>

               <div className="flex items-center justify-between mb-2">
                 <span className="text-blue-600 font-semibold text-sm">Optimized AI Settings</span>
                 <span className="font-bold text-blue-600">${results.daily_cost}</span>
               </div>
               <div className="w-full bg-slate-100 rounded-full h-2">
                 <div className="bg-blue-500 h-2 rounded-full" style={{ width: '50%' }}></div>
               </div>
            </div>

            {/* V2 DATA VISUALIZATION */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-4">Energy Curve (kWh vs Time)</h3>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                    <Tooltip />
                    <Line type="monotone" dataKey="baseline" stroke="#94a3b8" strokeWidth={2} name="Baseline" />
                    <Line type="monotone" dataKey="optimized" stroke="#2563eb" strokeWidth={3} name="AI Optimized" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400">
             <AlertCircle className="w-12 h-12 mb-2 opacity-50" />
             <p>Awaiting inputs for AI processing...</p>
          </div>
        )}
      </div>
    </div>
  );
}