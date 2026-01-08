
import React, { useState } from 'react';
import { SlideData } from './types';
import SlideContent from './components/SlideContent';

const SLIDES: SlideData[] = [
  {
    id: 'intro',
    title: 'Strategic Context: Fighting the Invisible Enemy',
    coreMessage: '50% of Veterans are at risk of undiagnosed heart failure, representing the single greatest threat to the VA healthcare budget.',
    visualizationDescription: 'Dynamic "Iceberg & Funnel" visualization illustrating how chronic conditions lead to silent heart failure.',
    simulationElements: [
      'Gold-standard clock simulation for undiagnosed patients',
      'VA Medical Center heatmap showing potential risk distribution'
    ],
    audiencePoints: {
      clinician: 'Non-invasively screen high-risk groups (LVEF < 40%) before symptoms manifest.',
      management: 'Strategic prevention of emergency admissions, saving hundreds of millions annually.',
      remote: 'Empower local clinics with Harvard/UCLA level screening capabilities without specialists.'
    }
  },
  {
    id: 'workflow',
    title: 'Workflow Revolution: From 180 Minutes to 10 Seconds',
    coreMessage: 'Eliminate diagnostic bottlenecks and reduce medical staff workload by over 90%.',
    visualizationDescription: 'Parallel track comparison showing the transformation from blood-test delays to instant AI analysis.',
    simulationElements: [
      'ER Bed Turnover Rate animation showing a 3x increase',
      'Nurse efficiency scaling dashboard'
    ],
    audiencePoints: {
      clinician: 'Rule-out cardiac issues in 10 seconds without invasive blood draws (NT-proBNP).',
      management: 'Operational efficiency maximization and increased outpatient capacity.',
      remote: 'Zero dependency on external labs or sample transportation logistics.'
    }
  },
  {
    id: 'evidence',
    title: 'Clinical Trust: Equitable Care for Every Veteran',
    coreMessage: 'Consistent high accuracy (AUROC 0.905+) across race, gender, and age supports the VA "Fair & Unbiased Care" policy.',
    visualizationDescription: 'Multi-dimensional radar chart and scatter plot proving performance consistency across demographics.',
    simulationElements: [
      'Persona-based simulation of 5 diverse veterans receiving identical high-quality diagnosis'
    ],
    audiencePoints: {
      clinician: 'Proven robustness in complex elderly veteran populations with multiple comorbidities.',
      management: 'Mitigate legal risks and fulfill health equity mandates automatically.',
      remote: 'Standardized diagnostic quality regardless of geographic or environmental stressors.'
    }
  },
  {
    id: 'finance',
    title: 'Financial Value: Strategic Budget Reallocation',
    coreMessage: 'One avoided heart failure admission ($109k) can fund 5 high-performance prosthetics or PTSD treatment for 10 veterans.',
    visualizationDescription: 'Interactive "Budget Pivot" diagram showing money moving from emergency costs to proactive veteran support.',
    simulationElements: [
      'ROI Golden Cross simulation achieving breakeven within 12 months'
    ],
    audiencePoints: {
      clinician: 'Free up ICU capacity for critical emergencies by reducing avoidable chronic admissions.',
      management: 'Zero CapEx (SaaS) model allows immediate deployment within operational budgets.',
      remote: 'Massive cost-efficiency compared to maintaining expensive Echo equipment in remote areas.'
    }
  },
  {
    id: 'integration',
    title: 'Operational Continuity: Seamless Coexistence',
    coreMessage: 'No new hardware required. Simply add "Two Lines of AI Intelligence" to your existing GE/Philips equipment.',
    visualizationDescription: 'UI/UX Mockup of a standard ECG report augmented with AI findings and EMR integration flow.',
    simulationElements: [
      'Over-The-Air software update animation on legacy medical hardware'
    ],
    audiencePoints: {
      clinician: 'Zero learning curve: AI results appear directly on the familiar ECG printout.',
      management: 'Maximize value and lifespan of existing multi-billion dollar hardware assets.',
      remote: 'Deploy to INDOPACOM Role 2/3 field hospitals using standard-issue ruggedized equipment.'
    }
  }
];

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const nextSlide = () => {
    if (currentSlideIndex < SLIDES.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900 pb-24">
      {/* Header */}
      <header className="bg-[#0f172a] text-white p-6 shadow-xl sticky top-0 z-50 border-b border-blue-500/30">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-500/20">M</div>
            <div>
              <h1 className="text-xl font-black tracking-tight leading-none">MEDICAL AI <span className="text-blue-400">STRATEGIC PROPOSAL</span></h1>
              <p className="text-[10px] text-blue-300/70 mt-1 uppercase tracking-[0.2em] font-bold">Securing the health of those who served</p>
            </div>
          </div>
          <div className="text-right hidden md:block">
            <div className="text-[10px] text-blue-400 font-mono bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">CONFIDENTIAL // VA-INDOPACOM RELATIONS</div>
            <div className="text-sm font-semibold italic mt-1 text-slate-300">"Early Detection, Equitable Care"</div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto mt-8 px-4">
        {/* Navigation Dots */}
        <div className="flex justify-center mb-8 gap-3">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => setCurrentSlideIndex(idx)}
              className={`h-1.5 transition-all duration-500 rounded-full shadow-sm ${currentSlideIndex === idx ? 'w-16 bg-blue-600' : 'w-4 bg-slate-300 hover:bg-slate-400'}`}
              title={slide.title}
            />
          ))}
        </div>

        {/* Current Slide Info */}
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex items-center gap-3 mb-3">
            <span className="bg-blue-600 text-white px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
              Section {currentSlideIndex + 1}
            </span>
            <div className="h-px flex-1 bg-slate-200"></div>
          </div>
          <h2 className="text-4xl font-black text-slate-800 tracking-tight leading-tight">{SLIDES[currentSlideIndex].title}</h2>
          <div className="mt-5 p-6 bg-white border-l-[6px] border-blue-600 rounded-r-xl shadow-sm ring-1 ring-slate-200">
            <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest block mb-2">Core Strategic Message</span>
            <p className="text-2xl text-slate-700 font-medium leading-relaxed italic">"{SLIDES[currentSlideIndex].coreMessage}"</p>
          </div>
        </div>

        {/* Content Component */}
        <SlideContent slide={SLIDES[currentSlideIndex]} />

        {/* Controls */}
        <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-slate-200 p-4 md:p-6 flex justify-between items-center z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
          <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
            <button 
              onClick={prevSlide}
              disabled={currentSlideIndex === 0}
              className={`flex items-center gap-2 px-8 py-3 rounded-xl font-bold transition-all text-sm ${currentSlideIndex === 0 ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-slate-100 text-slate-700 hover:bg-slate-200 active:scale-95'}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"/></svg>
              PREVIOUS
            </button>
            
            <div className="hidden lg:flex flex-col items-center">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Strategic Consultant Access</div>
              <div className="text-xs font-bold text-slate-600">Medical AI Global Government Affairs</div>
            </div>

            <button 
              onClick={nextSlide}
              disabled={currentSlideIndex === SLIDES.length - 1}
              className={`flex items-center gap-2 px-10 py-3 rounded-xl font-bold transition-all text-sm shadow-xl ${currentSlideIndex === SLIDES.length - 1 ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-blue-500/20 active:scale-95'}`}
            >
              {currentSlideIndex === SLIDES.length - 1 ? 'COMPLETE PROPOSAL' : 'CONTINUE'}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>
      </main>

      {/* Footer Credentials */}
      <div className="max-w-7xl mx-auto mt-16 px-4 mb-32 grid grid-cols-2 md:grid-cols-4 gap-4 opacity-60 hover:opacity-100 transition-opacity">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
          <span className="text-xl mb-1">🎖️</span>
          <span className="text-[10px] font-black text-slate-400 uppercase mb-1">Target</span>
          <span className="text-xs font-bold text-slate-700 leading-tight">U.S. Dept of Veterans Affairs</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
          <span className="text-xl mb-1">🌏</span>
          <span className="text-[10px] font-black text-slate-400 uppercase mb-1">Geography</span>
          <span className="text-xs font-bold text-slate-700 leading-tight">INDOPACOM Operations</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
          <span className="text-xl mb-1">🔐</span>
          <span className="text-[10px] font-black text-slate-400 uppercase mb-1">Security</span>
          <span className="text-xs font-bold text-slate-700 leading-tight">HIPAA & GDPR Compliant</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center text-center">
          <span className="text-xl mb-1">📈</span>
          <span className="text-[10px] font-black text-slate-400 uppercase mb-1">Evidence</span>
          <span className="text-xs font-bold text-slate-700 leading-tight">FDA De Novo (Pending)</span>
        </div>
      </div>
    </div>
  );
};

export default App;
