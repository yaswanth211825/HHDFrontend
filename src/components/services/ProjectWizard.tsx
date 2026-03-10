"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Maximize, Layers, Wallet, Upload, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';

export default function ProjectWizard() {
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  const nextStep = () => setStep(prev => Math.min(prev + 1, totalSteps));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));
  const submit = () => setStep(6); // Success step

  return (
    <section id="start" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Decorative BG */}
      <div className="absolute -right-[20%] -top-[10%] w-[50%] h-[50%] rounded-full bg-yellow-500/10 blur-[120px] pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="text-yellow-500 font-semibold tracking-wider text-sm uppercase mb-3 block">Start Your Journey</span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">Let's build your dream.</h2>
          <p className="text-neutral-400">Give us a few details and our architects will reach out within 24 hours.</p>
        </div>

        <div className="bg-white text-black rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 overflow-hidden">
          
          {/* Progress Bar */}
          {step <= totalSteps && (
            <div className="bg-neutral-100 px-8 py-6 border-b border-gray-200 flex items-center justify-between">
              <span className="font-semibold text-neutral-700 text-sm">Step {step} of {totalSteps}</span>
              <div className="flex gap-2">
                {[...Array(totalSteps)].map((_, i) => (
                  <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i + 1 <= step ? 'w-8 bg-black' : 'w-4 bg-gray-200'}`} />
                ))}
              </div>
            </div>
          )}

          <div className="p-8 md:p-12 min-h-[400px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center text-white">
                      <MapPin size={24} />
                    </div>
                    <h3 className="text-2xl font-bold">Where is your plot located?</h3>
                  </div>
                  <input type="text" placeholder="e.g. Jubilee Hills, Hyderabad" className="w-full text-xl p-4 border-b-2 border-gray-400 focus:border-black outline-none transition-colors bg-transparent placeholder:text-gray-400" autoFocus />
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center text-white">
                      <Maximize size={24} />
                    </div>
                    <h3 className="text-2xl font-bold">What is the plot dimensions?</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-neutral-700 mb-2 block">Width (ft)</label>
                      <input type="number" placeholder="30" className="w-full text-xl p-4 bg-gray-100 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-black focus:border-black transition-all" />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-neutral-700 mb-2 block">Length (ft)</label>
                      <input type="number" placeholder="40" className="w-full text-xl p-4 bg-gray-100 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-black focus:border-black transition-all" />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center text-white">
                      <Layers size={24} />
                    </div>
                    <h3 className="text-2xl font-bold">How many floors?</h3>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['G + 1', 'G + 2', 'G + 3', 'More'].map((fl) => (
                      <button key={fl} className="py-4 border-2 border-gray-300 rounded-xl hover:border-black hover:bg-gray-100 font-semibold transition-all text-black">
                        {fl}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div key="4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center text-white">
                      <Wallet size={24} />
                    </div>
                    <h3 className="text-2xl font-bold">Estimated Budget</h3>
                  </div>
                  <div className="space-y-3">
                    {['₹ 50L - 1Cr', '₹ 1Cr - 2Cr', '₹ 2Cr - 5Cr', ' Above ₹ 5Cr'].map((bg) => (
                      <label key={bg} className="flex items-center justify-between p-4 border-2 border-gray-300 rounded-xl cursor-pointer hover:border-black hover:bg-gray-50 transition-all">
                        <span className="font-semibold">{bg}</span>
                        <input type="radio" name="budget" className="w-5 h-5 accent-black" />
                      </label>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div key="5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center text-white">
                      <Upload size={24} />
                    </div>
                    <h3 className="text-2xl font-bold">Upload Documents (Optional)</h3>
                  </div>
                  <div className="border-2 border-dashed border-gray-400 rounded-2xl p-10 text-center hover:border-black hover:bg-gray-50 transition-all cursor-pointer">
                    <Upload className="mx-auto mb-4 text-gray-600" size={32} />
                    <p className="font-semibold text-black">Drag & drop files here</p>
                    <p className="text-sm text-gray-600 mt-2">Any rough sketches or plot documents</p>
                    <button className="mt-6 font-semibold bg-white border border-gray-200 px-6 py-2 rounded-full shadow-sm text-sm">
                      Browse Files
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 6 && (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                  <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={48} className="text-green-500" />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">Request Submitted!</h3>
                  <p className="text-gray-600 mb-8 max-w-sm mx-auto">Our senior architect will review your requirements and call you within 24 hours.</p>
                  <button className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-neutral-800">
                    Return to Homepage
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer Controls */}
          {step <= totalSteps && (
            <div className="bg-neutral-100 p-6 border-t border-gray-200 flex justify-between items-center">
              <button 
                onClick={prevStep}
                className={`font-semibold flex items-center gap-2 px-6 py-3 rounded-full hover:bg-gray-200 transition-colors ${step === 1 ? 'opacity-0 pointer-events-none' : ''}`}
              >
                <ArrowLeft size={18} /> Back
              </button>
              
              {step < totalSteps ? (
                <button 
                  onClick={nextStep}
                  className="bg-black text-white font-semibold flex items-center gap-2 px-8 py-3 rounded-full hover:bg-neutral-800 transition-all shadow-md active:scale-95"
                >
                  Continue <ArrowRight size={18} />
                </button>
              ) : (
                <button 
                  onClick={submit}
                  className="bg-yellow-500 text-black font-semibold flex items-center gap-2 px-8 py-3 rounded-full hover:bg-yellow-400 transition-all shadow-md active:scale-95 border border-yellow-600"
                >
                  Submit Project Request <CheckCircle2 size={18} />
                </button>
              )}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
