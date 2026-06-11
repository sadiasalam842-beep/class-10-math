import React, { useState } from "react";
import { slidesData } from "./slidesData";
import IntroScreen from "./components/IntroScreen";
import Whiteboard from "./components/Whiteboard";
import { 
  ArrowLeft, ChevronLeft, ChevronRight, BookOpen, PenTool, HelpCircle, 
  Sparkles, CheckCircle2, List, Play, Award, GraduationCap, X, MonitorPlay
} from "lucide-react";

export default function App() {
  const [viewMode, setViewMode] = useState<"intro" | "presentation">("intro");
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  
  // Splitscreen Whiteboard state
  const [showRightBoard, setShowRightBoard] = useState(false);
  const [activeBoardTopic, setActiveBoardTopic] = useState("");

  // Quiz Answer Reveal states (stores slideId => true/false, questionId => true/false)
  const [revealedSolutions, setRevealedSolutions] = useState<Record<number, boolean>>({});

  const currentSlide = slidesData[currentSlideIndex];

  const handleNextSlide = () => {
    if (currentSlideIndex < slidesData.length - 1) {
      setCurrentSlideIndex((prev) => prev + 1);
      // Automatically keep the board sync or updated if open
      setActiveBoardTopic(slidesData[currentSlideIndex + 1].banglaTitle);
    }
  };

  const handlePrevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((prev) => prev - 1);
      setActiveBoardTopic(slidesData[currentSlideIndex - 1].banglaTitle);
    }
  };

  const toggleSolution = (qId: number) => {
    setRevealedSolutions((prev) => ({
      ...prev,
      [qId]: !prev[qId],
    }));
  };

  const startPresentation = () => {
    setViewMode("presentation");
    setActiveBoardTopic(slidesData[0].banglaTitle);
  };

  // Re-enter the gorgeous intro banner
  const exitClassroom = () => {
    setViewMode("intro");
    setShowRightBoard(false);
  };

  // If we are in the introduction state, serve the Jahid Hasan intro page immediately
  if (viewMode === "intro") {
    return <IntroScreen onStartClass={startPresentation} />;
  }

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col font-sans selection:bg-rose-500 selection:text-white">
      
      {/* Presentation Classroom Navigation Header */}
      <nav className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-4 py-3 sticky top-0 z-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={exitClassroom}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-slate-200 transition text-slate-400 text-xs flex items-center gap-1"
            title="ইনট্রো স্ক্রিনে ফিরে যান"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">ইনট্রো</span>
          </button>
          
          <div className="h-4 w-px bg-slate-800"></div>

          <div className="flex flex-col">
            <span className="text-[10px] sm:text-xs font-mono font-bold tracking-wider text-rose-500 uppercase">
              Instructor: Md. Jahid Hasan
            </span>
            <span className="text-xs sm:text-sm font-semibold text-slate-100 font-sans tracking-tight leading-tight">
              SSC FIRESTORM CLASS
            </span>
          </div>
        </div>

        {/* Dynamic Navigation Progress and Arrows */}
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-1 bg-slate-900 px-3 py-1 border border-slate-800 rounded-full text-xs font-mono">
            <span className="text-rose-400 font-bold">{currentSlideIndex + 1}</span>
            <span className="text-slate-600">/</span>
            <span className="text-slate-400">{slidesData.length}</span>
          </div>

          <button
            onClick={handlePrevSlide}
            disabled={currentSlideIndex === 0}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 disabled:opacity-40 text-slate-300 active:scale-95 transition"
            title="পূর্ববর্তী স্লাইড"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={handleNextSlide}
            disabled={currentSlideIndex === slidesData.length - 1}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 disabled:opacity-40 text-slate-300 active:scale-95 transition"
            title="পরবর্তী স্লাইড"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="h-4 w-px bg-slate-800 mx-1"></div>

          {/* Whiteboard Splitscreen Trigger */}
          <button
            onClick={() => setShowRightBoard(!showRightBoard)}
            className={`flex items-center gap-1.5 py-1.5 px-3.5 rounded-lg border font-bold transition text-xs active:scale-95 ${
              showRightBoard
                ? "bg-rose-500 text-white border-rose-400 shadow-lg shadow-rose-950/20"
                : "bg-slate-900 border-slate-800 hover:border-rose-900 text-rose-400 hover:bg-slate-900"
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>ইন্টারেক্টিভ বোর্ড {showRightBoard ? 'বন্ধ' : 'খুলুন'}</span>
          </button>
        </div>
      </nav>

      {/* Main Splitscreen / Single-screen Area */}
      <div className="flex-1 flex flex-col md:flex-row min-h-0 relative">
        
        {/* Left Drawer / Side Quick table of contents */}
        <aside className="hidden lg:flex w-64 bg-slate-950/40 border-r border-slate-900 flex-col py-4 px-3 shrink-0">
          <div className="flex items-center gap-1.5 px-2 pb-3 mb-3 border-b border-slate-900/60 text-slate-400">
            <List className="w-3.5 h-3.5" />
            <span className="text-xs font-bold font-mono tracking-wider uppercase">শ্রেণিকক্ষ সূচিপত্র</span>
          </div>

          <div className="space-y-1 overflow-y-auto flex-1">
            {slidesData.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => {
                  setCurrentSlideIndex(idx);
                  setActiveBoardTopic(slide.banglaTitle);
                }}
                className={`w-full text-left p-2.5 rounded-xl flex flex-col gap-1 transition ${
                  currentSlideIndex === idx
                    ? "bg-rose-950/30 border border-rose-900/40 text-rose-300 shadow-md"
                    : "bg-transparent border border-transparent hover:bg-slate-900/60 text-slate-400 hover:text-slate-200"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">
                    SLIDE {idx + 1}
                  </span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded uppercase ${
                    slide.category === "theory" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/10" : "bg-orange-500/10 text-orange-400 border border-orange-500/10"
                  }`}>
                    {slide.category}
                  </span>
                </div>
                <span className="font-sans text-xs font-semibold leading-tight line-clamp-1">
                  {slide.banglaTitle}
                </span>
              </button>
            ))}
          </div>

          {/* Quick info badges */}
          <div className="space-y-2 mt-4 pt-4 border-t border-slate-900">
            <div className="flex items-center gap-2 text-[10px] text-slate-500">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>SSC Firestorm - গণিত ৩</span>
            </div>
          </div>
        </aside>

        {/* Current Presentation Slide Stage */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 flex flex-col justify-between gap-6 transition-all duration-300">
          
          {/* Top category marker / title */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-rose-500 uppercase tracking-widest bg-rose-500/10 px-2.5 py-1 rounded-full">
                {currentSlide.category === "theory" ? "তত্ত্বীয় আলোচনা" : "মডেল ও অনুশীলনী"}
              </span>
              <span className="text-xs text-slate-500">
                টপিক: {currentSlide.title}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-100 font-sans tracking-tight mt-1 bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
              {currentSlide.banglaTitle}
            </h2>
            
            <p className="text-xs sm:text-sm text-slate-400 font-medium">
              📁 {currentSlide.topic}
            </p>
          </div>

          {/* Slide Core Content area */}
          <div className="flex-1 mt-6">
            
            {/* If it is a theory slide with formulas */}
            {currentSlide.latexContent && (
              <div className="bg-gradient-to-br from-slate-950 via-[#0a0c10] to-[#040608] border border-slate-800/80 rounded-2xl p-6 shadow-xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-2xl group-hover:bg-rose-500/10 transition-colors duration-500"></div>
                <h3 className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-1.5 border-b border-slate-800 pb-2">
                  <BookOpen className="w-3 text-rose-400" />
                  বীজগণিতীয় সুত্র ও অনুসিদ্ধান্তের চার্ট
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentSlide.latexContent.map((latexLine, index) => (
                    <div
                      key={index}
                      className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800/50 p-3.5 rounded-xl flex items-center justify-between gap-3 text-slate-200 transition duration-150 hover:border-slate-700 hover:shadow-md"
                    >
                      <span className="font-mono text-xs sm:text-sm font-semibold tracking-wide flex-1 leading-relaxed selection:bg-rose-500 text-left">
                        {latexLine}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* If it is a math question practice slide */}
            {currentSlide.questions && (
              <div className="space-y-6">
                {currentSlide.questions.map((q) => {
                  const isRevealed = revealedSolutions[q.id];
                  return (
                    <div
                      key={q.id}
                      className="bg-gradient-to-b from-[#111319] to-[#090b0e] border border-slate-800/80 rounded-2xl p-5 shadow-xl transition-all duration-300"
                    >
                      {/* Question Header */}
                      <div className="flex items-center justify-between border-b border-slate-800/60 pb-3 mb-4">
                        <span className="text-xs font-mono font-extrabold text-orange-400 bg-orange-400/5 border border-orange-400/10 px-2 py-0.5 rounded">
                          {q.typeText}
                        </span>
                        
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => {
                              setShowRightBoard(true);
                              setActiveBoardTopic(`${q.typeText} সমাধান`);
                            }}
                            className="text-xs bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 px-2 py-1 rounded-md transition flex items-center gap-1"
                          >
                            <PenTool className="w-3 h-3" />
                            <span>বোর্ডে সমাধান টাইপ করুন</span>
                          </button>
                        </div>
                      </div>

                      {/* Question Body */}
                      <div className="space-y-1">
                        <p className="text-base sm:text-lg font-bold font-sans text-slate-200 tracking-tight leading-relaxed selection:bg-rose-500">
                          {q.problemBangla}
                        </p>
                        <p className="text-xs font-mono font-medium text-slate-500 leading-normal">
                          Problem: {q.problem}
                        </p>
                      </div>

                      {/* Interactive Solution Accordion */}
                      <div className="mt-4 pt-4 border-t border-slate-800/40">
                        <button
                          onClick={() => toggleSolution(q.id)}
                          className="flex items-center gap-2 py-1.5 px-3 rounded-lg bg-rose-500/10 border border-rose-500/25 hover:bg-rose-500 hover:text-white transition text-rose-400 font-bold text-xs"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          <span>{isRevealed ? "উত্তর ও ধাপসমূহ লুকান" : "উত্তর ও সম্পূর্ণ সমাধান দেখুন"}</span>
                        </button>

                        {/* Expandable step-by-step resolution list */}
                        {isRevealed && (
                          <div className="mt-4 p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3.5 animate-fadeIn">
                            <div>
                              <span className="text-[10px] font-mono font-bold text-slate-500 tracking-wider block mb-1">
                                STEP-BY-STEP RESOLUTION (ধাপসমূহ)
                              </span>
                              
                              <div className="space-y-2 mt-2">
                                {q.solutionSteps?.map((step, sIdx) => (
                                  <div
                                    key={sIdx}
                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed pl-1 border-l-2 border-slate-800"
                                  >
                                    <span className="text-rose-500 font-mono font-bold text-xs pt-0.5 select-none">
                                      {sIdx + 1}.
                                    </span>
                                    <span className="font-sans font-medium">{step}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Final Answer highlighter */}
                            <div className="pt-3 border-t border-slate-900 flex items-center justify-between">
                              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-xs">
                                <CheckCircle2 className="w-4 h-4 fill-emerald-900/10" />
                                <span>চুড়ান্ত ফলাফল (Final Result)</span>
                              </div>
                              <span className="font-mono text-sm sm:text-base font-bold text-emerald-400 bg-emerald-500/5 px-3 py-1 border border-emerald-500/15 rounded-lg selection:bg-emerald-500 selection:text-slate-900">
                                {q.finalAnswer}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick info or descriptive text footer */}
          <div className="mt-8 bg-slate-950/40 border border-slate-900 p-4 rounded-2xl flex items-center gap-3">
            <div className="p-1 rounded bg-slate-800">
              <Sparkles className="w-4 h-4 text-rose-500 animate-pulse" />
            </div>
            <p className="text-xs text-slate-500 leading-normal font-sans">
              শিক্ষক যেকোনো প্রশ্ন সমাধান করতে ডানদিকের ইন্টারেক্টিভ টাইপিং বোর্ড ব্যবহার করতে পারেন। এতে ল্যাপটপ দিয়ে ইংরেজিতে টাইপ করলে বাংলায় লেখার জন্য বাংলিশ কিবোর্ড এবং বীজগণিতীয় পাওয়ার জেনারেটর যুক্ত রয়েছে।
            </p>
          </div>

        </div>

        {/* Right Splitscreen Blackboard Interactive Dashboard */}
        {showRightBoard && (
          <div className="w-full md:w-[45%] lg:w-[40%] xl:w-[45%] border-t md:border-t-0 md:border-l border-slate-800 p-4 bg-[#050609] flex flex-col min-h-[400px] md:min-h-0 relative shrink-0">
            {/* Quick close button on whiteboard */}
            <div className="absolute top-6 right-6 z-10">
              <button
                onClick={() => setShowRightBoard(false)}
                className="p-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
                title="বোর্ড বন্ধ করুন"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="flex-1 min-h-0">
              <Whiteboard slideTopic={activeBoardTopic} />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
