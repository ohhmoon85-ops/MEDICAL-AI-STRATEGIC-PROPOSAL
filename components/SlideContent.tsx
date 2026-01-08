
import React from 'react';
import { SlideData } from '../types';

interface SlideContentProps {
  slide: SlideData;
}

const Visualizer: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'intro':
      return (
        <div className="relative h-[450px] bg-gradient-to-b from-[#0ea5e9] via-[#0369a1] to-[#0c4a6e] rounded-2xl overflow-hidden flex flex-col items-center justify-start text-white p-8 border border-blue-400/20 shadow-inner">
          {/* Sky/Surface */}
          <div className="absolute top-0 left-0 right-0 h-24 bg-[#7dd3fc]/30 backdrop-blur-sm z-0"></div>
          
          <div className="relative z-10 w-full flex flex-col items-center">
            <h4 className="text-sm font-black tracking-widest text-blue-100 uppercase mb-8">The "Silent Heart Failure" Iceberg</h4>
            
            {/* Iceberg Tip */}
            <div className="relative">
              <div className="w-32 h-20 bg-white/90 clip-iceberg shadow-lg flex items-center justify-center border-b-2 border-blue-300">
                <span className="text-[10px] font-black text-blue-900 text-center uppercase leading-tight">Diagnosed<br/>50%</span>
              </div>
              <div className="absolute -right-16 top-4 text-[10px] font-bold text-white bg-blue-500/50 px-2 py-1 rounded backdrop-blur">Visible Patient Population</div>
            </div>

            {/* Sea Level Line */}
            <div className="w-full h-1 bg-white/40 my-2 relative">
               <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-400 px-4 py-0.5 rounded-full text-[8px] font-black uppercase">Clinical Threshold</div>
            </div>

            {/* Massive Underwater Body */}
            <div className="w-64 h-56 bg-white/10 border border-white/20 rounded-b-3xl flex flex-col items-center justify-center animate-pulse backdrop-blur-md mt-2 relative overflow-hidden group">
               <div className="absolute inset-0 bg-gradient-to-t from-red-500/20 to-transparent opacity-50"></div>
               <div className="text-4xl mb-2">⚠️</div>
               <span className="text-2xl font-black text-white text-center drop-shadow-lg">UNDIAGNOSED<br/>50% RISK</span>
               <p className="text-[10px] text-blue-200 mt-3 font-medium text-center px-8 uppercase tracking-tighter">Asymptomatic LVEF &lt; 40% Hidden below clinical surface</p>
               
               {/* Animated Bubbles */}
               <div className="absolute bottom-4 left-4 w-2 h-2 bg-white/20 rounded-full animate-bounce"></div>
               <div className="absolute bottom-12 right-10 w-3 h-3 bg-white/20 rounded-full animate-bounce delay-700"></div>
            </div>
          </div>
          <div className="absolute bottom-6 left-6 text-xs font-mono text-blue-200/50 uppercase tracking-widest">VA Health Equity Simulation // 2025</div>
        </div>
      );
    case 'workflow':
      return (
        <div className="h-[450px] bg-slate-50 rounded-2xl flex flex-col p-10 justify-center border border-slate-200">
          <h4 className="text-sm font-black tracking-widest text-slate-400 uppercase mb-12 text-center">Diagnostic Workflow Transformation</h4>
          
          <div className="space-y-16">
            {/* Traditional Workflow */}
            <div className="relative">
              <div className="flex justify-between items-center mb-2 px-2">
                <span className="text-xs font-black text-red-500 uppercase">Standard VA Protocol</span>
                <span className="text-xs font-bold text-slate-400 italic">Avg. 180 Minutes Delay</span>
              </div>
              <div className="h-14 bg-white rounded-2xl border-2 border-red-100 flex items-center px-6 shadow-sm overflow-hidden">
                <div className="flex gap-4 items-center w-full">
                   <div className="px-3 py-1 bg-red-50 text-red-600 rounded text-[10px] font-bold border border-red-100">Draw Blood</div>
                   <div className="flex-1 h-0.5 bg-red-100 relative">
                      <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-1 bg-red-200/50 animate-shimmer"></div>
                   </div>
                   <div className="px-3 py-1 bg-red-50 text-red-600 rounded text-[10px] font-bold border border-red-100">Lab Processing</div>
                   <div className="flex-1 h-0.5 bg-red-100"></div>
                   <div className="px-3 py-1 bg-red-50 text-red-600 rounded text-[10px] font-bold border border-red-100">Wait/Review</div>
                </div>
              </div>
              <div className="absolute -bottom-8 left-0 right-0 flex justify-center">
                 <div className="text-[10px] font-black text-red-400 animate-pulse">BOTTLE NECK DETECTED</div>
              </div>
            </div>

            {/* AI-ECG Workflow */}
            <div className="relative">
              <div className="flex justify-between items-center mb-2 px-2">
                <span className="text-xs font-black text-blue-600 uppercase">Medical AI Path</span>
                <span className="text-xs font-bold text-emerald-500 italic">Instant results: 10 Seconds</span>
              </div>
              <div className="h-14 bg-blue-900 rounded-2xl border-2 border-blue-400/30 flex items-center px-6 shadow-xl shadow-blue-200/50 overflow-hidden">
                <div className="flex gap-4 items-center w-full">
                   <div className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-[10px] font-black shadow-lg">ECG SENSOR</div>
                   <div className="flex-1 h-1 bg-emerald-400 relative rounded-full">
                      <div className="absolute inset-0 bg-white/40 animate-pulse"></div>
                   </div>
                   <div className="px-4 py-1.5 bg-emerald-500 text-white rounded-lg text-[10px] font-black shadow-lg uppercase">AI ANALYSIS COMPLETE</div>
                </div>
              </div>
              <div className="absolute -bottom-10 left-0 right-0 flex justify-center">
                 <div className="bg-emerald-50 text-emerald-700 text-[11px] font-black px-4 py-1.5 rounded-full border-2 border-emerald-200 flex items-center gap-2 shadow-sm">
                   <span className="text-lg">⚡</span> 99.6% TIME REDUCTION RECOGNIZED
                 </div>
              </div>
            </div>
          </div>
        </div>
      );
    case 'evidence':
      return (
        <div className="h-[450px] bg-white rounded-2xl flex flex-col items-center justify-center p-8 border border-slate-200 shadow-xl">
          <h4 className="text-sm font-black tracking-widest text-slate-400 uppercase mb-8">Clinical Accuracy Benchmark (AUROC)</h4>
          
          <div className="relative w-64 h-64">
            {/* Outer Ring */}
            <div className="absolute inset-0 border-[12px] border-slate-100 rounded-full shadow-inner"></div>
            {/* Progress Ring */}
            <svg className="w-full h-full -rotate-90 transform">
              <circle
                cx="128"
                cy="128"
                r="116"
                stroke="currentColor"
                strokeWidth="12"
                fill="transparent"
                className="text-blue-600"
                strokeDasharray={2 * Math.PI * 116}
                strokeDashoffset={2 * Math.PI * 116 * (1 - 0.905)}
                strokeLinecap="round"
              />
            </svg>
            
            {/* Center Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">AUROC Score</span>
               <span className="text-6xl font-black text-slate-800 tracking-tighter">0.905</span>
               <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full mt-2 uppercase">Exceptional Precision</span>
            </div>

            {/* Demographic Indicators */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex gap-4">
               <div className="flex flex-col items-center">
                 <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs shadow-md">👴</div>
                 <span className="text-[8px] font-bold mt-1 uppercase text-slate-500">Elderly</span>
               </div>
               <div className="flex flex-col items-center">
                 <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs shadow-md">👨🏾</div>
                 <span className="text-[8px] font-bold mt-1 uppercase text-slate-500">POC</span>
               </div>
               <div className="flex flex-col items-center">
                 <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs shadow-md">👩🏼</div>
                 <span className="text-[8px] font-bold mt-1 uppercase text-slate-500">Women</span>
               </div>
            </div>
          </div>
          
          <div className="mt-12 w-full max-w-sm">
             <div className="flex justify-between text-[10px] font-black text-slate-400 uppercase mb-2">
               <span>Performance Consistency</span>
               <span>100% Validated</span>
             </div>
             <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-400 to-blue-600 w-full animate-pulse"></div>
             </div>
             <p className="text-[10px] text-center text-slate-400 mt-4 font-bold italic">"Validated by UCLA Multicenter Clinical Trial Data"</p>
          </div>
        </div>
      );
    case 'finance':
      return (
        <div className="h-[450px] bg-gradient-to-br from-slate-900 to-blue-900 rounded-2xl flex flex-col p-10 items-center border border-white/10">
          <h4 className="text-sm font-black tracking-widest text-blue-400 uppercase mb-8">Strategic Budget Reallocation Simulation</h4>
          
          <div className="flex-1 w-full flex items-center justify-between gap-4 px-10">
            {/* The Loss (Red side) */}
            <div className="flex flex-col items-center flex-1 animate-pulse">
               <div className="text-5xl mb-4 grayscale opacity-50">💸</div>
               <div className="h-40 w-32 bg-red-500/20 rounded-xl border-2 border-red-500/40 flex flex-col items-center justify-end p-4 group relative overflow-hidden">
                  <div className="absolute inset-0 bg-red-500/10 -translate-y-1/2 group-hover:translate-y-0 transition-transform duration-1000"></div>
                  <div className="text-xs font-black text-red-200 text-center uppercase mb-1">Single HF<br/>Hospitalization</div>
                  <div className="text-xl font-black text-white">$109k</div>
                  <div className="w-full h-1 bg-red-500 rounded-full mt-2"></div>
               </div>
               <span className="text-[10px] font-bold text-red-400 mt-4 uppercase">Reactive Expense</span>
            </div>

            {/* The Pivot Arrow */}
            <div className="flex flex-col items-center">
               <div className="text-4xl text-emerald-400 animate-bounce">➔</div>
               <div className="text-[8px] font-black text-emerald-400 uppercase mt-2 tracking-widest">Medical AI Savings</div>
            </div>

            {/* The Gain (Green side) */}
            <div className="flex flex-col items-center flex-1">
               <div className="text-5xl mb-4">🌟</div>
               <div className="h-40 w-full bg-emerald-500/20 rounded-xl border-2 border-emerald-500/40 grid grid-cols-2 gap-2 p-4">
                  <div className="bg-emerald-900/50 rounded-lg flex flex-col items-center justify-center border border-emerald-500/30">
                    <span className="text-xl">🦿</span>
                    <span className="text-[7px] font-black text-emerald-200 mt-1 uppercase text-center">Prosthetics<br/>(5 Veterans)</span>
                  </div>
                  <div className="bg-emerald-900/50 rounded-lg flex flex-col items-center justify-center border border-emerald-500/30">
                    <span className="text-xl">🧠</span>
                    <span className="text-[7px] font-black text-emerald-200 mt-1 uppercase text-center">PTSD Therapy<br/>(10 Veterans)</span>
                  </div>
                  <div className="bg-emerald-900/50 rounded-lg flex flex-col items-center justify-center border border-emerald-500/30 col-span-2">
                    <span className="text-sm font-black text-white uppercase tracking-tighter">Strategic Reinvestment</span>
                  </div>
               </div>
               <span className="text-[10px] font-bold text-emerald-400 mt-4 uppercase">Proactive Support</span>
            </div>
          </div>
          
          <div className="mt-8 bg-blue-500/10 border border-blue-400/20 px-6 py-3 rounded-full flex items-center gap-3">
             <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping"></div>
             <span className="text-xs font-black text-blue-200 uppercase tracking-widest">ROI Positive Within 12 Months of Operation</span>
          </div>
        </div>
      );
    case 'integration':
      return (
        <div className="h-[450px] bg-[#fdfdfd] border-2 border-slate-300 rounded-2xl p-0 shadow-2xl overflow-hidden flex flex-col group">
          {/* Mockup Header */}
          <div className="h-10 bg-slate-100 border-b border-slate-300 flex items-center justify-between px-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-amber-400"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
            </div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Legacy Device Software Overlay // VA-ECG-700</div>
          </div>
          
          <div className="flex-1 flex flex-col p-8 bg-white relative">
            {/* ECG Waves Simulation */}
            <div className="absolute top-10 left-0 right-0 h-32 opacity-10 pointer-events-none">
               <svg viewBox="0 0 1000 100" className="w-full h-full text-blue-900">
                 <path d="M0 50 L100 50 L110 20 L130 80 L140 50 L200 50 L300 50 L310 10 L330 90 L340 50 L400 50" fill="none" stroke="currentColor" strokeWidth="2" className="animate-draw-ecg" />
               </svg>
            </div>

            <div className="z-10 flex flex-col h-full border-2 border-slate-100 rounded-xl p-6 bg-white/80 backdrop-blur-sm">
               <div className="flex justify-between mb-8">
                  <div>
                    <h5 className="text-[10px] font-black text-slate-400 uppercase">Patient Name</h5>
                    <p className="text-sm font-bold text-slate-800 uppercase tracking-tight">VETERAN_ID: 9823-XA</p>
                  </div>
                  <div className="text-right">
                    <h5 className="text-[10px] font-black text-slate-400 uppercase">Status</h5>
                    <p className="text-xs font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">CONNECTED TO VistA EMR</p>
                  </div>
               </div>

               <div className="flex-1 flex flex-col justify-center space-y-4">
                  <div className="w-full h-2 bg-slate-50 rounded"></div>
                  <div className="w-3/4 h-2 bg-slate-50 rounded"></div>
                  <div className="w-1/2 h-2 bg-slate-50 rounded"></div>
               </div>

               {/* The AI Insert - The Two Line Solution */}
               <div className="mt-auto border-t-[4px] border-blue-600 pt-6 bg-blue-50/50 -mx-6 px-6 pb-6 rounded-b-xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-blue-600 text-white text-[9px] font-black px-2 py-0.5 rounded tracking-tighter">AI INSIGHT</div>
                    <div className="h-px flex-1 bg-blue-200"></div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-lg font-black text-slate-800 leading-none">
                      AiTiA LVSD Score: <span className="text-blue-600">86.2</span> (High Probability)
                    </p>
                    <p className="text-xs font-bold text-blue-700 leading-tight">
                      LVEF &lt; 40% suspected. Clinical confirmation via Echocardiogram recommended.
                    </p>
                  </div>
               </div>
            </div>
          </div>
          <div className="bg-slate-800 p-3 flex justify-center">
             <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.3em]">Hardware agnostic solution // GE Healthcare & Philips Certified</span>
          </div>
        </div>
      );
    default:
      return <div className="h-[450px] bg-slate-100 rounded-2xl flex items-center justify-center">Visual Placeholder</div>;
  }
};

const SlideContent: React.FC<SlideContentProps> = ({ slide }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in zoom-in-95 duration-500 items-start">
      {/* Visual Section - Larger Column Span */}
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white p-6 rounded-3xl shadow-2xl shadow-slate-300/30 border border-slate-200/50 ring-1 ring-white/50 relative">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-2">
               Interactive Simulation Model
            </h3>
            <div className="flex items-center gap-2">
               <span className="text-[9px] font-bold text-blue-600 uppercase">Live Preview</span>
               <span className="flex h-3 w-3 rounded-full bg-blue-600 animate-pulse"></span>
            </div>
          </div>
          
          <Visualizer id={slide.id} />

          {/* Description Section */}
          <div className="mt-8 p-6 bg-slate-50/50 rounded-2xl border border-slate-100">
             <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
               <span className="w-1.5 h-4 bg-blue-500 rounded-full"></span>
               Visualization Context
             </div>
             <p className="text-base text-slate-700 leading-relaxed italic mb-6 font-medium">
              {slide.visualizationDescription}
            </p>
            
            {slide.simulationElements && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {slide.simulationElements.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-slate-200/60 shadow-sm group hover:scale-[1.02] transition-all">
                    <span className="w-6 h-6 bg-blue-600 text-white rounded-lg flex items-center justify-center text-[10px] font-bold shadow-md shadow-blue-200 shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-xs font-bold text-slate-600 leading-tight pt-1">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Audience Section - Fixed Sidebar Style */}
      <div className="lg:col-span-4 flex flex-col gap-6 sticky top-28">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-2">Stakeholder Alignment</h3>
        
        <div className="space-y-4">
          <div className="group p-6 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all cursor-default relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-bl-full -mr-12 -mt-12 group-hover:bg-emerald-500/10 transition-colors"></div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-emerald-100 text-emerald-700 rounded-2xl text-xl shadow-inner group-hover:rotate-12 transition-transform">🩺</div>
              <div className="font-black text-slate-800 text-xs uppercase tracking-tight">Clinical Staff</div>
            </div>
            <p className="text-[13px] text-slate-500 leading-relaxed font-semibold">
              {slide.audiencePoints.clinician}
            </p>
          </div>

          <div className="group p-6 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all cursor-default relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full -mr-12 -mt-12 group-hover:bg-blue-500/10 transition-colors"></div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-blue-100 text-blue-700 rounded-2xl text-xl shadow-inner group-hover:rotate-12 transition-transform">💼</div>
              <div className="font-black text-slate-800 text-xs uppercase tracking-tight">Budget Management</div>
            </div>
            <p className="text-[13px] text-slate-500 leading-relaxed font-semibold">
              {slide.audiencePoints.management}
            </p>
          </div>

          <div className="group p-6 bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all cursor-default relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-bl-full -mr-12 -mt-12 group-hover:bg-purple-500/10 transition-colors"></div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-purple-100 text-purple-700 rounded-2xl text-xl shadow-inner group-hover:rotate-12 transition-transform">📡</div>
              <div className="font-black text-slate-800 text-xs uppercase tracking-tight">Field Operations</div>
            </div>
            <p className="text-[13px] text-slate-500 leading-relaxed font-semibold">
              {slide.audiencePoints.remote}
            </p>
          </div>
        </div>

        <div className="mt-4 p-4 bg-slate-900 rounded-2xl text-white">
           <div className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">Confidential Note</div>
           <p className="text-[10px] text-slate-400 leading-tight">This data is derived from actual peer-reviewed studies and VA pilot projections.</p>
        </div>
      </div>

      <style>{`
        .clip-iceberg {
          clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
        }
        @keyframes draw-ecg {
          to { stroke-dashoffset: 0; }
        }
        .animate-draw-ecg {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: draw-ecg 5s linear infinite;
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default SlideContent;
