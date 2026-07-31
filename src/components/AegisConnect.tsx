'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Smartphone, CheckCircle, Languages, FileSearch, Tag, CreditCard, ChevronRight, Zap } from 'lucide-react';

const TABS = [
  { id: 'vendor', label: 'Indian Vendor' },
  { id: 'buyer', label: 'Singapore Buyer' },
  { id: 'official', label: 'Government Official' }
];

const STEPS = {
  vendor: [
    { id: 1, icon: CheckCircle, title: 'Identity Verified', desc: 'Aadhaar / Udyam tied to AEGIS.' },
    { id: 2, icon: Tag, title: 'Product Upload', desc: 'AI auto-tags items from image.' },
    { id: 3, icon: Languages, title: 'AI Translation', desc: 'Hindi to English instant listing.' },
    { id: 4, icon: FileSearch, title: 'Compliance Check', desc: 'HS Code & duty automated.' },
    { id: 5, icon: CreditCard, title: 'Smart Pricing', desc: 'INR to SGD calculation.' },
    { id: 6, icon: Smartphone, title: 'Go Live', desc: 'Live on SG Marketplace with PayNow.' }
  ]
  // Add other roles similarly if needed, for brevity implementing vendor fully.
};

export default function AegisConnect() {
  const [activeTab, setActiveTab] = useState('vendor');
  const [activeStep, setActiveStep] = useState(1);

  const steps = STEPS.vendor; // using vendor steps for the demo

  return (
    <section id="aegis-connect" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <Smartphone className="w-4 h-4" />
            <span>Interactive Platform Demo</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            Experience AEGIS Connect
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-600"
          >
            See how the platform unifies the trade lifecycle across borders in real-time.
          </motion.p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-200 inline-flex">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setActiveStep(1); }}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.id 
                    ? 'bg-navy text-white shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Steps List */}
          <div className="space-y-3">
            {steps.map((step) => {
              const Icon = step.icon;
              const isActive = activeStep === step.id;
              
              return (
                <div 
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`p-4 rounded-xl cursor-pointer transition-all border ${
                    isActive 
                      ? 'bg-white border-blue-500 shadow-md ring-1 ring-blue-500' 
                      : 'bg-white border-slate-200 hover:border-blue-300 hover:shadow-sm opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-start">
                    <div className={`p-2 rounded-lg mr-4 ${isActive ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className={`font-semibold mb-1 ${isActive ? 'text-slate-900' : 'text-slate-700'}`}>
                        Step {step.id}: {step.title}
                      </h4>
                      <p className="text-sm text-slate-500">{step.desc}</p>
                    </div>
                    {isActive && <ChevronRight className="w-5 h-5 ml-auto text-blue-500 mt-2" />}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Smartphone Simulator */}
          <div className="relative mx-auto w-[320px] h-[640px] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden ring-4 ring-slate-200/50">
            {/* Notch */}
            <div className="absolute top-0 inset-x-0 h-6 bg-slate-800 rounded-b-xl w-32 mx-auto z-50"></div>
            
            {/* Screen Content */}
            <div className="absolute inset-0 bg-white pt-10 pb-6 flex flex-col relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 p-5 h-full flex flex-col"
                >
                  {/* Phone Header */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-bold text-navy text-lg">AEGIS Connect</span>
                    <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden"></div>
                  </div>

                  {/* Dynamic Content based on activeStep */}
                  {activeStep === 1 && (
                     <div className="text-center space-y-6 mt-10">
                       <div className="w-24 h-24 bg-emerald-100 rounded-full mx-auto flex items-center justify-center">
                         <CheckCircle className="w-12 h-12 text-emerald-600" />
                       </div>
                       <h3 className="text-xl font-bold">Identity Verified</h3>
                       <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-left">
                         <p className="text-sm text-slate-500 mb-1">Aadhaar Linked</p>
                         <p className="font-mono text-slate-900">XXXX-XXXX-9912</p>
                         <hr className="my-3 border-slate-200" />
                         <p className="text-sm text-slate-500 mb-1">Udyam Registration</p>
                         <p className="font-mono text-slate-900">UDYAM-MH-19-XXXXXX</p>
                       </div>
                       <button className="w-full bg-navy text-white py-3 rounded-lg mt-4">Continue</button>
                     </div>
                  )}

                  {activeStep === 2 && (
                    <div className="space-y-4">
                      <h3 className="font-bold text-lg">Upload Product</h3>
                      <div className="aspect-square bg-slate-100 border-2 border-dashed border-slate-300 rounded-xl flex items-center justify-center relative overflow-hidden group">
                        <div className="text-center">
                          <Tag className="w-8 h-8 mx-auto text-slate-400 mb-2" />
                          <span className="text-sm text-slate-500">Tap to upload photo</span>
                        </div>
                        {/* Mock Image */}
                        <div className="absolute inset-0 bg-blue-50/50 backdrop-blur-sm flex items-center justify-center border-4 border-blue-200 rounded-xl">
                           <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded absolute top-2 right-2 flex items-center"><Zap className="w-3 h-3 mr-1" /> AI Vision</span>
                           <div className="text-center font-medium text-navy text-lg">Handwoven Cotton Saree</div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-4">
                        <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-full">#Textiles</span>
                        <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-full">#Handmade</span>
                      </div>
                    </div>
                  )}

                  {activeStep === 3 && (
                    <div className="space-y-6">
                      <h3 className="font-bold text-lg">AI Translation</h3>
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                        <p className="text-xs text-slate-400 mb-2 font-medium uppercase">Original (Hindi)</p>
                        <p className="text-slate-800 font-medium">प्रीमियम सूती साड़ी, हाथ से बुनी हुई।</p>
                      </div>
                      <div className="flex justify-center">
                        <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                          <Languages className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 relative">
                        <div className="absolute top-2 right-2"><Zap className="w-3 h-3 text-blue-500" /></div>
                        <p className="text-xs text-blue-400 mb-2 font-medium uppercase">English (SG Market)</p>
                        <p className="text-navy font-bold">Premium Handwoven Cotton Saree.</p>
                      </div>
                    </div>
                  )}

                  {activeStep === 4 && (
                    <div className="space-y-4">
                      <h3 className="font-bold text-lg">Compliance Check</h3>
                      <div className="bg-white border-2 border-emerald-100 p-4 rounded-xl text-center space-y-4">
                        <div className="w-16 h-16 mx-auto bg-emerald-50 rounded-full flex items-center justify-center">
                          <FileSearch className="w-8 h-8 text-emerald-500" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-500">Auto-Assigned HS Code</p>
                          <p className="text-2xl font-mono font-bold text-navy">5208.11</p>
                        </div>
                        <div className="text-left bg-slate-50 p-3 rounded text-sm">
                          <div className="flex justify-between mb-1">
                            <span className="text-slate-500">Import Duty (SG)</span>
                            <span className="font-medium">0% (FTA)</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-500">GST (SG)</span>
                            <span className="font-medium">9%</span>
                          </div>
                        </div>
                        <button className="w-full bg-emerald-500 text-white py-2 rounded-lg text-sm font-medium">Verify & Proceed</button>
                      </div>
                    </div>
                  )}

                  {activeStep === 5 && (
                    <div className="space-y-4">
                      <h3 className="font-bold text-lg">Smart Pricing</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="text-xs text-slate-500">Your Price (INR)</label>
                          <div className="text-3xl font-bold text-slate-900">₹2,500</div>
                        </div>
                        <div className="h-px w-full bg-slate-200"></div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between text-slate-600">
                            <span>Logistics (estimated)</span>
                            <span>+ ₹450</span>
                          </div>
                          <div className="flex justify-between text-slate-600">
                            <span>Platform Fee (2%)</span>
                            <span>+ ₹50</span>
                          </div>
                        </div>
                        <div className="bg-navy p-4 rounded-xl text-white mt-4 relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-4 opacity-20"><CreditCard className="w-16 h-16" /></div>
                          <p className="text-sm text-slate-300">Listing Price in Singapore</p>
                          <p className="text-3xl font-bold font-mono mt-1">S$48.50</p>
                          <p className="text-xs text-slate-400 mt-2">Live conversion rate applied</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeStep === 6 && (
                    <div className="space-y-4 flex flex-col h-full">
                      <div className="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded inline-block font-medium mb-2">LIVE IN SINGAPORE</div>
                      <div className="border border-slate-200 rounded-xl overflow-hidden flex-1 flex flex-col">
                        <div className="h-40 bg-slate-100 flex items-center justify-center text-slate-400">
                           [ Product Image ]
                        </div>
                        <div className="p-4 flex-1 flex flex-col">
                          <h4 className="font-bold text-navy text-lg mb-1">Premium Handwoven Cotton Saree</h4>
                          <p className="text-xs text-slate-500 mb-4">Ships from Maharashtra, India</p>
                          <div className="text-2xl font-bold text-slate-900 mb-4">S$48.50</div>
                          
                          <div className="mt-auto space-y-2">
                            <button className="w-full bg-[#0056D2] text-white py-3 rounded-lg font-medium shadow-md shadow-blue-500/20">
                              Buy Now
                            </button>
                            <button className="w-full bg-[#6A1B9A] text-white py-3 rounded-lg font-medium flex items-center justify-center space-x-2">
                              <span>Pay with</span> <span className="font-bold italic">PayNow</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Home indicator */}
            <div className="absolute bottom-2 inset-x-0 h-1 bg-slate-300 w-32 mx-auto rounded-full z-50"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
