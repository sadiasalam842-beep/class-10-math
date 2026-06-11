import React, { useState } from "react";
import { 
  Play, Award, GraduationCap, Clock, Sparkles, BookOpen, 
  Flame, Dna, Activity, Heart, Atom, ShieldAlert
} from "lucide-react";

interface IntroScreenProps {
  onStartClass: () => void;
}

export default function IntroScreen({ onStartClass }: IntroScreenProps) {
  const [activeTab, setActiveTab] = useState<"credentials" | "vision">("credentials");

  return (
    <div className="min-h-screen relative bg-[#050303] text-white flex flex-col justify-between overflow-x-hidden selection:bg-rose-600 selection:text-white">
      
      {/* Background Layer with Fire Red Gradients & lightning embers */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Soft glowing mesh circles */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-red-950/20 blur-[130px] mix-blend-screen animate-pulse duration-5000"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] rounded-full bg-orange-950/20 blur-[160px] mix-blend-screen animate-pulse duration-3000"></div>
        
        {/* Fiery dust particle overlay effect */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(239,68,68,0.04),transparent_60%)]"></div>

        {/* Dynamic neon grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1b0d0d_1px,transparent_1px),linear-gradient(to_bottom,#1b0d0d_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_80%,transparent_100%)] opacity-40"></div>

        {/* Floating animated cells/bacteria - Celebrating Jahid Hasan's major: Microbiology! */}
        <div className="absolute top-[25%] left-[8%] w-12 h-12 rounded-full border border-rose-500/10 bg-rose-500/5 blur-[1px] animate-bounce duration-5000 flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-rose-500/15 animate-ping"></div>
        </div>
        <div className="absolute bottom-[35%] left-[12%] w-16 h-16 rounded-full border border-orange-500/10 bg-orange-500/5 blur-[2px] animate-pulse duration-4000 flex items-center justify-center">
          <div className="w-8 h-2 rounded-full bg-orange-500/10 rotate-45 animate-spin"></div>
        </div>
        <div className="absolute top-[18%] right-[15%] w-14 h-14 rounded-full border border-yellow-500/10 bg-yellow-500/5 blur-[1px] animate-pulse duration-5000"></div>
      </div>

      {/* Floating Sparkles & Lightning Glowing Bolt Background Graphic */}
      <div className="absolute right-[33%] top-[25%] opacity-15 pointer-events-none animate-pulse">
        <svg width="220" height="380" viewBox="0 0 100 150" fill="none" className="text-rose-500">
          <path d="M40 0 L10 80 H45 L20 150 L90 60 H48 L75 0 Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Header Bar */}
      <header className="relative z-10 max-w-7xl mx-auto w-full px-6 py-5 flex items-center justify-between border-b border-red-950/20">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-red-600 via-orange-500 to-yellow-500 flex items-center justify-center shadow-lg shadow-red-950/40 font-black tracking-wider text-xl group">
            <span className="group-hover:scale-110 transition duration-300">F</span>
            <div className="absolute -inset-0.5 bg-gradient-to-tr from-red-500 to-orange-400 rounded-xl blur-md opacity-20 group-hover:opacity-60 transition"></div>
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-sm tracking-widest font-black bg-gradient-to-r from-red-400 via-orange-400 to-yellow-300 bg-clip-text text-transparent">
              SSC FIRESTORM
            </span>
            <span className="text-[9px] text-slate-500 font-mono tracking-wider">Premium Lecture Ecosystem</span>
          </div>
        </div>
        
        {/* Animated quote badge */}
        <div className="hidden md:flex items-center gap-2.5 px-4 py-1.5 bg-red-950/20 border border-red-500/25 rounded-full text-[11px] text-rose-300 font-semibold font-mono shadow-inner shadow-red-950/40">
          <Flame className="w-3.5 h-3.5 text-orange-500 animate-bounce" />
          <span>লক্ষ্য একটাই: SSC তে সেরা হওয়া 🎯</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 max-w-7xl mx-auto w-full px-6 py-10 flex-grow flex flex-col lg:flex-row items-center gap-12 justify-center">
        
        {/* Left Column: Premium Branding & Launch button */}
        <div className="flex-1 flex flex-col gap-6 text-center lg:text-left">
          
          <div className="inline-flex self-center lg:self-start items-center gap-2 px-3.5 py-1.5 bg-rose-500/10 border border-rose-500/30 rounded-xl text-rose-400 font-mono text-[11px] font-bold uppercase tracking-widest animate-pulse">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400 animate-spin" />
            <span>Masterclass Chapter 3 • Algebraic Expressions</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans tracking-tight leading-none font-black uppercase">
            <span className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 bg-clip-text text-transparent filter drop-shadow-[0_2px_15px_rgba(239,68,68,0.25)] block">
              SSC FIRESTORM
            </span>
            <span className="text-slate-100 font-light block mt-1 tracking-tight">
              CLASSROOM
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-400 max-w-md mx-auto lg:mx-0 leading-relaxed font-normal">
            একটি প্রিমিয়াম ল্যাপটপ-অনুকূল টাইপিং বোর্ড, উন্নত ধাপে ধাপে বীজগণিতীয় সমাধান কার্ড, এবং ২৮টি সম্পূর্ণ বিস্তারিত স্লাইডের জাদুকরী সমন্বয়।
          </p>

          {/* Quick Stats Bento Line */}
          <div className="grid grid-cols-3 gap-3 p-1.5 bg-slate-950/60 border border-slate-900 rounded-2xl max-w-md mx-auto lg:mx-0">
            <div className="p-3 text-center bg-slate-950 rounded-xl border border-rose-950/20">
              <span className="text-xl font-bold font-mono text-rose-500 block">২৮টি</span>
              <span className="text-[10px] text-slate-500">পূর্ণাঙ্গ স্লাইড</span>
            </div>
            <div className="p-3 text-center bg-slate-950 rounded-xl border border-rose-950/20">
              <span className="text-xl font-bold font-mono text-orange-500 block">১০০%</span>
              <span className="text-[10px] text-slate-500">টাইপিং বোর্ড</span>
            </div>
            <div className="p-3 text-center bg-slate-950 rounded-xl border border-rose-950/20">
              <span className="text-xl font-bold font-mono text-yellow-500 block">০%</span>
              <span className="text-[10px] text-slate-500">বিজ্ঞাপন (AdFree)</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-4">
            <button
              onClick={onStartClass}
              className="group relative px-8 py-4.5 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 hover:from-red-500 hover:to-orange-400 text-white font-extrabold rounded-2xl shadow-xl shadow-red-950/50 active:scale-[0.98] transition duration-200 flex items-center justify-center gap-3 antialiased text-base w-full sm:w-auto"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500 to-yellow-400 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-300"></div>
              <Play className="w-5 h-5 fill-white group-hover:scale-110 transition duration-200 relative z-10" />
              <span className="relative z-10 font-bold text-slate-100">ক্লাস শুরু করুন (Start Lecture)</span>
            </button>
            
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium font-mono">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span>LIVE: Master Series Board is Ready</span>
            </div>
          </div>
        </div>

        {/* Right Column: Instructor Profile & Microbiology Interactive Science Graphics */}
        <div className="w-full max-w-xl relative">
          
          {/* Main glowing border */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 rounded-3xl blur opacity-30 animate-pulse duration-4000"></div>
          
          <div className="relative bg-gradient-to-b from-[#110606] to-[#080404] border border-red-950/60 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col gap-6 overflow-hidden">
            
            {/* Background elements (cells / dna) inside the card */}
            <div className="absolute top-2 right-2 opacity-5 pointer-events-none">
              <Dna className="w-32 height-32 text-orange-500 rotate-12" />
            </div>

            {/* Premium Header: Instructor Credentials Badge */}
            <div className="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-red-950/40">
              <div className="flex items-center gap-4">
                {/* Visual Avatar containing Jahid Hasan's smart cartoon illustration portrait */}
                <div className="relative group/avatar">
                  <div className="absolute -inset-1 bg-gradient-to-r from-red-500 to-orange-500 rounded-full blur opacity-40 group-hover/avatar:opacity-80 transition animate-pulse duration-3000"></div>
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-red-500/50 shadow-xl bg-slate-900 shrink-0">
                    <img 
                      src="/src/assets/images/instructor_jahid_1781152398730.png" 
                      alt="Md. Jahid Hasan Portrait" 
                      className="w-full h-full object-cover scale-105 group-hover/avatar:scale-115 transition duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-1 right-1 w-3 h-3 bg-emerald-500 border-2 border-slate-950 rounded-full animate-bounce"></span>
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-mono font-black uppercase text-rose-500 tracking-widest block animate-pulse">
                    Course Instructor
                  </span>
                  <span className="text-xl sm:text-2xl font-extrabold font-sans text-slate-100 tracking-tight block">
                    Md. Jahid Hasan
                  </span>
                </div>
              </div>

              {/* Notre Dame Badge + Microbiology Badges */}
              <div className="flex flex-col gap-1 items-end">
                <span className="px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full text-[10px] font-bold text-red-400 font-mono">
                  DU Microbiology 🧪
                </span>
                <span className="px-3 py-0.5 bg-orange-500/10 border border-orange-500/20 rounded-full text-[9px] font-bold text-orange-400 font-mono">
                  Notre Dame Alumni 🎓
                </span>
              </div>
            </div>

            {/* Custom Tab selectors for Interactive details */}
            <div className="flex gap-2 p-1 bg-slate-950 border border-slate-900 rounded-xl">
              <button
                onClick={() => setActiveTab("credentials")}
                className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition ${
                  activeTab === "credentials" 
                    ? "bg-red-500/15 text-rose-300 border border-red-500/30" 
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                আমার তথ্য ও প্রোফাইল
              </button>
              <button
                onClick={() => setActiveTab("vision")}
                className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition ${
                  activeTab === "vision" 
                    ? "bg-red-500/15 text-rose-300 border border-red-500/30" 
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                মাইক্রোবায়োলজি ল্যাব (DU Lab Live)
              </button>
            </div>

            {/* Tab content area */}
            <div className="min-h-[170px] flex flex-col justify-between">
              {activeTab === "credentials" ? (
                <div className="space-y-3.5">
                  <div className="flex gap-3.5 items-start">
                    <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-center justify-center text-rose-400 shrink-0">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">University Platform</span>
                      <p className="text-sm font-medium text-slate-200 mt-0.5">
                        University of Dhaka (Department of Microbiology)
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3.5 items-start">
                    <div className="w-9 h-9 rounded-xl bg-orange-500/10 border border-orange-500/25 flex items-center justify-center text-orange-400 shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">College Background</span>
                      <p className="text-sm font-medium text-slate-200 mt-0.5">
                        Notre Dame College (NDC, Dhaka Alumni)
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3.5 items-start">
                    <div className="w-9 h-9 rounded-xl bg-yellow-500/10 border border-yellow-500/25 flex items-center justify-center text-yellow-400 shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Teaching Experience</span>
                      <p className="text-xs font-semibold text-slate-200 mt-1 leading-relaxed">
                        1.5+ Years Mentoring Top SSC General Mathematics / Higher Math / Chemistry / Physics Candidates from top schools of Dhaka (Adamjee Cantonment Public School, Viqarunnisa Noon School, BAF Shaheen School, Dhaka Residential Model School)
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                /* Celebration of Microbiology major content with interactive canvas cell illustrations */
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    {/* Pulsing Science animation model */}
                    <div className="relative w-18 h-18 bg-rose-950/20 border border-rose-500/20 rounded-2xl flex items-center justify-center text-rose-400 shrink-0">
                      <Atom className="w-9 h-9 animate-spin text-rose-400" />
                      <div className="absolute top-1 left-1 w-2 h-2 rounded-full bg-yellow-500 animate-ping"></div>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Microbial Lens Graphic</span>
                      <p className="text-xs text-slate-300 leading-relaxed mt-1">
                        আমি ঢাকা বিশ্ববিদ্যালয়ের মাইক্রোবায়োলজি বিভাগের ছাত্র বলেই ডিজাইনটি বিজ্ঞানমনস্ক ও গাণিতিক সূত্রের ছোঁয়ায় সাজানো হয়েছে। নিচে আমার প্রিয় ল্যাব নোটবুক কুইক রিভিউ সহ।
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-1">
                    <div className="p-2 bg-slate-950 border border-slate-900 rounded-xl text-center">
                      <span className="text-[10px] text-slate-500 block">আণুবীক্ষণিক বিশ্লেষণ</span>
                      <span className="text-xs text-rose-400 font-mono font-bold mt-0.5 inline-block">Cellular Models Active</span>
                    </div>
                    <div className="p-2 bg-slate-950 border border-slate-900 rounded-xl text-center">
                      <span className="text-[10px] text-slate-500 block">গাণিতিক নির্ভুলতা</span>
                      <span className="text-xs text-emerald-400 font-mono font-bold mt-0.5 inline-block">Verified Equations</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Premium Handwritten Notes Book Mockup - "আমি তোমার সেরা রেজাল্ট এর জন্য যথেষ্ট" */}
            <div className="relative bg-gradient-to-r from-red-950/20 to-orange-950/20 border-l-[3px] border-orange-500 bg-slate-950/40 rounded-xl p-4 flex gap-3.5 items-center mt-2">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shrink-0"></div>
              <div className="flex flex-col">
                <span className="text-[9px] font-mono font-black tracking-widest text-[#bd7331] uppercase block mb-1">
                  My Diary Handwritten Note 📝
                </span>
                <p className="text-xs font-serif leading-relaxed text-slate-300 italic">
                  &ldquo;আমি তোমার সেরা রেজাল্ট এর জন্য যথেষ্ট!&rdquo; - সঠিক প্রস্তুতি আজই, সফলতা তোমার হবেই!
                </p>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Footer Details */}
      <footer className="relative z-10 max-w-7xl mx-auto w-full px-6 py-6 border-t border-red-950/20 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-slate-650 font-mono">
          &copy; {new Date().getFullYear()} SSC Firestorm Classroom. Custom animated graphics environment for Md. Jahid Hasan.
        </p>
        <p className="text-xs text-rose-500/40 font-mono tracking-widest uppercase">
          Department of Microbiology, DU • Notre Dame College Alumnus Selection
        </p>
      </footer>
    </div>
  );
}
