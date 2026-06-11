import React, { useRef, useState, useEffect } from "react";
import { 
  Type, Clipboard, Trash2, Keyboard, Sparkles, AlertCircle, Check, 
  HelpCircle, AlignLeft, Settings, PenTool, BookOpen, Undo, Share,
  Eye, EyeOff
} from "lucide-react";

interface WhiteboardProps {
  onRecognize?: (text: string) => void;
  slideTopic?: string;
}

export default function Whiteboard({ onRecognize, slideTopic }: WhiteboardProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [typedText, setTypedText] = useState<string>("(ax - by - cz)² = a²x² + b²y² + c²z² - 2abxy\nমান নির্ণয়: x² + 1/x² = q²");
  const [boardHistory, setBoardHistory] = useState<string[]>([]);
  const [selectedFont, setSelectedFont] = useState<string>("font-sans");
  const [typingMode, setTypingMode] = useState<"banglish" | "english">("banglish");
  const [autoPowerConvert, setAutoPowerConvert] = useState<boolean>(true);
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);
  const [savedEquations, setSavedEquations] = useState<string[]>([]);

  // Workspace settings: show/hide tools and tabs
  const [showSidebar, setShowSidebar] = useState<boolean>(true);
  const [sidebarTab, setSidebarTab] = useState<"sandbox" | "helpers" | "history">("sandbox");

  // Multimodel Keyboard Sandbox states
  const [sandboxInput, setSandboxInput] = useState<string>("");
  const [sandboxConversionPreview, setSandboxConversionPreview] = useState<string>("");
  const [selectedKeyboardModel, setSelectedKeyboardModel] = useState<"avro" | "syllable" | "casual" | "direct" | "ai">("avro");
  const [isAiTranslating, setIsAiTranslating] = useState<boolean>(false);

  // Sample quick templates for class Chapter 3 math notes
  const quickTemplates = [
    { label: "বর্গ সূত্র ১", text: "(a + b)² = a² + 2ab + b²" },
    { label: "মান নির্ণয় ১", text: "x + 1/x = " },
    { label: "ঘন অনুসিদ্ধান্ত", text: "a³ + b³ = (a + b)³ - 3ab(a + b)" },
    { label: "গুণফল ৩", text: "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca)" },
  ];

  // Font choices
  const fonts = [
    { id: "font-sans", name: "Hind Siliguri (ফন্ট ১)", className: "font-sans tracking-normal" },
    { id: "font-mono", name: "JetBrains Mono (ফন্ট ২)", className: "font-mono" },
    { id: "font-serif", name: "Playfair Display (ফন্ট ৩)", className: "font-serif italic font-semibold" },
  ];

  // Map of basic Banglish syllables to make classroom typing incredibly fluid for laptop users
  const banglishRules = [
    { pat: "sherajalt", rep: "সেরা রেজাল্ট" },
    { pat: "prostuti", rep: "প্রস্তুতি" },
    { pat: "shafolyo", rep: "সাফল্য" },
    { pat: "dhonnobad", rep: "ধন্যবাদ" },
    { pat: "shothik", rep: "সঠিক" },
    { pat: "shoman", rep: "সমান" },
    { pat: "prodotto", rep: "প্রদত্ত" },
    { pat: "biddut", rep: "বিদ্যুৎ" },
    { pat: "onushiddanto", rep: "অনুসিদ্ধান্ত" },
    { pat: "suthro", rep: "সূত্র" },
    { pat: "nirnoy", rep: "নির্ণয়" },
    { pat: "borgo", rep: "বর্গ" },
    { pat: "rashi", rep: "রাশি" },
    { pat: "dhori", rep: "ধরি" },
    { pat: "ghon", rep: "ঘন" },
    { pat: "ami", rep: "আমি" },
    { pat: "tumi", rep: "তুমি" },
    { pat: "amar", rep: "আমার" },
    { pat: "tomar", rep: "তোমার" },
    { pat: "bhalo", rep: "ভালো" },
    { pat: "gonit", rep: "গণিত" },
    { pat: "proman", rep: "প্রমাণ" },
    { pat: "hole", rep: "হলে" },
  ];

  // Genuine Avro-style Phonetic translit parser
  const translitAvroText = (text: string): string => {
    // Split input on word boundaries to translate word-by-word while keeping punctuation and math operators intact
    const tokens = text.split(/([a-zA-Z0-9\^]+)/);
    const converted = tokens.map((token) => {
      // If it doesn't look like a phonetically typed word, return as.is
      if (!/^[a-zA-Z]+$/.test(token)) {
        return token;
      }

      const lower = token.toLowerCase();

      // 1. Core isolated math variables (e.g. "x", "y", "z") should stay as they are
      if (token.length === 1 && ["x", "y", "z", "a", "b", "c", "p", "q", "m", "n", "k", "g", "t", "d", "e", "o"].includes(lower)) {
        return token;
      }

      // 2. High priority dictionary for flawless spelling of standard words
      const avroDict: Record<string, string> = {
        "ami": "আমি",
        "tumi": "তুমি",
        "amar": "আমার",
        "tomar": "তোমার",
        "amader": "আমাদের",
        "bhalo": "ভালো",
        "achhe": "আছে",
        "ache": "আছে",
        "obhro": "অভ্র",
        "obAvro": "অভ্র",
        "obvro": "অভ্র",
        "keyboard": "কিবোর্ড",
        "borgo": "বর্গ",
        "gonit": "গণিত",
        "math": "গণিত",
        "man": "মান",
        "nirnoy": "নির্ণয়",
        "suthro": "सूत्र",
        "shutra": "সূত্র",
        "sutr": "সূত্র",
        "onushiddanto": "অনুসিদ্ধান্ত",
        "onusiddanto": "অনুসিদ্ধান্ত",
        "proman": "প্রমাণ",
        "prodotto": "প্রদত্ত",
        "rashi": "রাশি",
        "dhori": "ধরি",
        "dhari": "ধরি",
        "deoya": "দেওয়া",
        "deya": "দেয়া",
        "shoman": "সমান",
        "shorthonushare": "শর্তানুসারে",
        "ebong": "এবং",
        "ba": "বা",
        "othoba": "অথবা",
        "kintu": "কিন্তু",
        "dhaka": "ঢাকা",
        "dhakar": "ঢাকার",
        "ssc": "এসএসসি",
        "class": "ক্লাস",
        "slide": "স্লাইড",
        "ekhane": "এখানে",
        "eikhane": "এখানে",
        "dhonnobad": "ধন্যবাদ",
        "shothik": "সঠিক",
        "shafolyo": "সাফল্য",
        "biddut": "বিদ্যুৎ",
        "pabo": "পাব",
        "pawa": "পাওয়া",
        "hole": "হলে",
        "korbo": "করব",
        "kori": "করি",
        "kore": "করে",
        "shei": "সেই",
        "cheye": "চেয়ে",
        "thake": "থাকে",
        "thaka": "থাকা",
        "gele": "গেলে",
        "kora": "করা",
        "ashche": "আসছে",
        "fakibaji": "ফাঁকিবাজি",
        "shubidha": "সুবিধা",
        "paben": "পাবেন",
        "gune": "গুণে",
        "gun": "গুণ",
        "bhaag": "ভাগ",
        "bhag": "ভাগ",
        "karone": "কারণে",
        "ebhabe": "এভাবে",
        "jeve": "যেভাবে",
        "jeivabe": "যেভাবে"
      };

      if (avroDict[lower]) {
        return avroDict[lower];
      }

      // 3. Sequential character parsing implementing classic phonetic equivalents
      let bangla = "";
      let idx = 0;
      const len = token.length;

      while (idx < len) {
        const three = token.substring(idx, idx + 3).toLowerCase();
        const two = token.substring(idx, idx + 2).toLowerCase();
        const one = token.charAt(idx).toLowerCase();
        const rawOne = token.charAt(idx);

        // Three letter rules
        if (three === "rri") { bangla += "ৃ"; idx += 3; continue; }
        if (three === "kkh") { bangla += "ক্ষ"; idx += 3; continue; }
        if (three === "ggy") { bangla += "জ্ঞ"; idx += 3; continue; }

        // Two letter rules
        if (two === "kh") { bangla += "খ"; idx += 2; continue; }
        if (two === "gh") { bangla += "ঘ"; idx += 2; continue; }
        if (two === "ch") { bangla += "ছ"; idx += 2; continue; }
        if (two === "jh") { bangla += "ঝ"; idx += 2; continue; }
        if (two === "th") { bangla += "থ"; idx += 2; continue; }
        if (two === "dh") { bangla += "ধ"; idx += 2; continue; }
        if (two === "bh" || two === "vh") { bangla += "ভ"; idx += 2; continue; }
        if (two === "sh") { bangla += "শ"; idx += 2; continue; }
        if (two === "sh") { bangla += "শ"; idx += 2; continue; }
        if (two === "sz") { bangla += "ষ"; idx += 2; continue; }
        if (two === "ng") { bangla += "ং"; idx += 2; continue; }
        if (two === "oi") { bangla += "ৈ"; idx += 2; continue; }
        if (two === "ou") { bangla += "ৌ"; idx += 2; continue; }
        if (two === "ry") { bangla += "র্য"; idx += 2; continue; }

        // Case-sensitive characters representation like Avro
        if (rawOne === "T") { bangla += "ট"; idx += 1; continue; }
        if (rawOne === "D") { bangla += "ড"; idx += 1; continue; }
        if (rawOne === "R") { bangla += "ড়"; idx += 1; continue; }
        if (rawOne === "N") { bangla += "ণ"; idx += 1; continue; }
        if (rawOne === "S") { bangla += "ষ"; idx += 1; continue; }

        // Core single consonants
        if (one === "k") { bangla += "ক"; idx += 1; continue; }
        if (one === "g") { bangla += "গ"; idx += 1; continue; }
        if (one === "c") { bangla += "চ"; idx += 1; continue; }
        if (one === "j") { bangla += "জ"; idx += 1; continue; }
        if (one === "t") { bangla += "ত"; idx += 1; continue; }
        if (one === "d") { bangla += "দ"; idx += 1; continue; }
        if (one === "p") { bangla += "প"; idx += 1; continue; }
        if (one === "f") { bangla += "ফ"; idx += 1; continue; }
        if (one === "b") { bangla += "ব"; idx += 1; continue; }
        if (one === "v") { bangla += "ভ"; idx += 1; continue; }
        if (one === "m") { bangla += "ম"; idx += 1; continue; }
        if (one === "z") { bangla += "য"; idx += 1; continue; }
        if (one === "r") { bangla += "র"; idx += 1; continue; }
        if (one === "l") { bangla += "ল"; idx += 1; continue; }
        if (one === "s") { bangla += "স"; idx += 1; continue; }
        if (one === "h") { bangla += "হ"; idx += 1; continue; }
        if (one === "n") { bangla += "ন"; idx += 1; continue; }
        if (one === "y") { bangla += "য়"; idx += 1; continue; }
        if (one === "w") { bangla += "ো"; idx += 1; continue; }

        // Vowels (Independent)
        if (one === "a") { bangla += "আ"; idx += 1; continue; }
        if (one === "i") { bangla += "ই"; idx += 1; continue; }
        if (one === "u") { bangla += "উ"; idx += 1; continue; }
        if (one === "e") { bangla += "এ"; idx += 1; continue; }
        if (one === "o") { bangla += "ও"; idx += 1; continue; }

        bangla += rawOne;
        idx += 1;
      }

      // Convert independent vowels to postfix modifiers ('Kar') when they follow a consonant
      const vocalicMap: Record<string, string> = {
        "আ": "া",
        "ই": "ি",
        "উ": "ু",
        "এ": "ে",
        "ও": "ো",
        "ঐ": "ৈ",
        "ঔ": "ৌ"
      };

      const banglaConsonants = "কখগঘঙচছজঝঞটঠডঢণতথদধনপফবভমযরলশষসহড়ঢ়য়ক্ষজ্ঞ";
      let vocalizedResult = "";
      for (let k = 0; k < bangla.length; k++) {
        const char = bangla[k];
        const prev = bangla[k - 1];
        if (vocalicMap[char] && prev && banglaConsonants.includes(prev)) {
          vocalizedResult += vocalicMap[char];
        } else {
          vocalizedResult += char;
        }
      }

      return vocalizedResult;
    });

    return converted.join("");
  };

  // Model 2: Syllable Textbook Model (optimized for math textbook terms)
  const translitSyllableText = (text: string): string => {
    const tokens = text.split(/(\s+)/);
    const converted = tokens.map((token) => {
      const lower = token.toLowerCase();
      if (!lower.trim()) return token;
      
      const academicDict: Record<string, string> = {
        "borgo": "বর্গ",
        "nirnoy": "নির্ণয়",
        "proman": "প্রমাণ",
        "onushiddanto": "অনুসিদ্ধান্ত",
        "suthro": "সূত্র",
        "shutra": "সূত্র",
        "sutr": "সূত্র",
        "rashi": "রাশি",
        "dhori": "ধরি",
        "ghon": "ঘন",
        "deoya": "দেওয়া",
        "deya": "দেয়া",
        "ache": "আছে",
        "achhe": "আছে",
        "shoman": "সমান",
        "utpadok": "উৎপাদক",
        "bhagshesh": "ভাগশেষ",
        "upopaddo": "উপপাদ্য",
        "shortho": "শর্ত",
        "prodotto": "প্রদত্ত",
        "biddut": "বিদ্যুৎ",
        "shafolyo": "সাফল্য",
        "shothik": "সঠিক",
        "dhonnobad": "ধন্যবাদ",
        "man": "মান",
        "gonit": "গণিত",
        "rashe": "রাশি",
        "ebong": "এবং",
        "ba": "বা",
        "othoba": "অথবা"
      };
      
      if (academicDict[lower]) {
        return academicDict[lower];
      }
      
      return translitAvroText(token);
    });
    return converted.join("");
  };

  // Model 3: Casual Banglish Model (optimized for conversational phrases)
  const translitCasualText = (text: string): string => {
    const tokens = text.split(/(\s+)/);
    const converted = tokens.map((token) => {
      const lower = token.toLowerCase();
      if (!lower.trim()) return token;

      const casualDict: Record<string, string> = {
        "valo": "ভালো",
        "bhalo": "ভালো",
        "shono": "শোনো",
        "sono": "শোনো",
        "shoja": "সোজা",
        "soja": "সোজা",
        "kotha": "কথা",
        "boli": "বলি",
        "tumi": "তুমি",
        "ami": "আমি",
        "amar": "আমার",
        "tomar": "তোমার",
        "likhe": "লিখে",
        "likhbo": "লিখব",
        "khoje": "খুঁজে",
        "ashche": "আসছে",
        "thik": "ঠিক",
        "konta": "কোনটা",
        "korta": "কোনটা",
        "vai": "ভাই",
        "bhai": "ভাই",
        "dao": "দাও",
        "dekhbo": "দেখব",
        "korbo": "করব",
        "bolo": "বলো",
        "korlam": "করলাম",
        "hoy": "হয়",
        "hobe": "হবে"
      };

      if (casualDict[lower]) {
        return casualDict[lower];
      }
      
      return translitAvroText(token);
    });
    return converted.join("");
  };

  // Model 4: Simple raw character mapping (strictly maps characters physically)
  const translitDirectText = (text: string): string => {
    let result = "";
    const lower = text.toLowerCase();
    for (let i = 0; i < lower.length; i++) {
      const char = lower[i];
      const mapping: Record<string, string> = {
        'a': 'া',
        'b': 'ব',
        'c': 'চ',
        'd': 'দ',
        'e': 'ে',
        'f': 'ফ',
        'g': 'গ',
        'h': 'হ',
        'i': 'ি',
        'j': 'জ',
        'k': 'ক',
        'l': 'ল',
        'm': 'ম',
        'n': 'ন',
        'o': 'ো',
        'p': 'প',
        'q': 'ক',
        'r': 'র',
        's': 'স',
        't': 'ত',
        'u': 'ু',
        'v': 'ভ',
        'w': 'ও',
        'x': 'ক্স',
        'y': 'য়',
        'z': 'য',
        ' ': ' '
      };
      result += mapping[char] || char;
    }
    return result;
  };

  // Dynamic automatic conversion preview handler
  useEffect(() => {
    if (!sandboxInput) {
      setSandboxConversionPreview("");
      return;
    }

    if (selectedKeyboardModel === "avro") {
      setSandboxConversionPreview(translitAvroText(sandboxInput));
    } else if (selectedKeyboardModel === "syllable") {
      setSandboxConversionPreview(translitSyllableText(sandboxInput));
    } else if (selectedKeyboardModel === "casual") {
      setSandboxConversionPreview(translitCasualText(sandboxInput));
    } else if (selectedKeyboardModel === "direct") {
      setSandboxConversionPreview(translitDirectText(sandboxInput));
    } else if (selectedKeyboardModel === "ai") {
      // AI needs manual button action to prevent overloading,
      // so we preserve previous converted or show instruction
      if (!sandboxConversionPreview || sandboxConversionPreview.startsWith("অনুবাদ করার জন্য")) {
        setSandboxConversionPreview("অনুবাদ করার জন্য নিচের 'স্মার্ট এআই রূপান্তর' বাটনে ক্লিক করুন।");
      }
    }
  }, [sandboxInput, selectedKeyboardModel]);

  // AI-powered conversion with Gemini model 3.5-flash fallback on server
  const handleAiTransliterate = async () => {
    if (!sandboxInput.trim()) return;
    setIsAiTranslating(true);
    try {
      const response = await fetch("/api/translit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: sandboxInput })
      });
      const data = await response.json();
      if (data.text) {
        setSandboxConversionPreview(data.text);
      } else if (data.error) {
        setSandboxConversionPreview("ত্রুটি: " + data.error);
      }
    } catch (err) {
      setSandboxConversionPreview("ত্রুটি: সার্ভারের সাথে সংযোগে সমস্যা।");
    } finally {
      setIsAiTranslating(false);
    }
  };

  // Append translated text directly from sandbox into whiteboard text area
  const handleAppendFromSandbox = () => {
    if (!sandboxConversionPreview) return;
    insertTextAtCursor(" " + sandboxConversionPreview);
    setSandboxInput("");
    setSandboxConversionPreview("");
  };

  // Auto replacement caret list for powers (e.g. q^2 -> q², x^3 -> x³)
  const caretPowerMap: Record<string, string> = {
    "^2": "²",
    "^3": "³",
    "^4": "⁴",
    "^5": "⁵",
    "^6": "⁶",
    "^7": "⁷",
    "^8": "⁸",
    "^9": "⁹",
    "^0": "⁰",
    "^n": "ⁿ",
    "^x": "ˣ",
    "^y": "ʸ"
  };

  // Math helper symbols
  const mathSymbols = [
    { glyph: "²", desc: "বর্গ" },
    { glyph: "³", desc: "ঘন" },
    { glyph: "⁴", desc: "৪র্থ ঘাত" },
    { glyph: "⁵", desc: "৫ম ঘাত" },
    { glyph: "ⁿ", desc: "n ঘাত" },
    { glyph: "√", desc: "বর্গমূল" },
    { glyph: "±", desc: "প্লাস-মাইনাস" },
    { glyph: "÷", desc: "ভাগ" },
    { glyph: "×", desc: "গুণ" },
    { glyph: "≠", desc: "অসমান" },
    { glyph: "θ", desc: "কোণ থিটা" },
    { glyph: "π", desc: "পাই" },
    { glyph: "q", desc: "চলক q" },
    { glyph: "p", desc: "চলক p" },
    { glyph: "x", desc: "চলক x" },
    { glyph: "y", desc: "চলক y" },
    { glyph: "(ax - by - cz)²", desc: "বর্গ কাঠামো" }
  ];

  // Custom key buttons for Bangla alphabets to make manual composition easy
  const mathShorthands = [
    { char: "মান নির্ণয়: ", label: "মান নির্ণয়" },
    { char: "দেওয়া আছে, ", label: "দেওয়া আছে" },
    { char: "শর্তানুসারে: ", label: "শর্তানুসারে" },
    { char: " [ প্রমাণিত ]", label: "প্রমাণিত" },
  ];

  // Inserts text at the exact current cursor pointer in the text area
  const insertTextAtCursor = (textToInsert: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentVal = typedText;

    const updatedText = currentVal.substring(0, start) + textToInsert + currentVal.substring(end);
    
    // Save history point
    setBoardHistory((prev) => [...prev, currentVal]);
    setTypedText(updatedText);

    // Re-focus and update cursor selection
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + textToInsert.length, start + textToInsert.length);
    }, 15);
  };

  // Live typing event handler with real-time conversion rules
  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    let value = e.target.value;

    // 1. Process caret superscript replacements if enabled (e.g., q^2 -> q²)
    if (autoPowerConvert) {
      Object.keys(caretPowerMap).forEach((caret) => {
        if (value.includes(caret)) {
          value = value.replaceAll(caret, caretPowerMap[caret]);
        }
      });
    }

    // 2. Process Banglish phonetic replacements if phonetic typing keyboard mode is active
    if (typingMode === "banglish") {
      value = translitAvroText(value);
    }

    setTypedText(value);
  };

  // Clipboard copy helper
  const handleCopyToClipboard = () => {
    if (!typedText) return;
    navigator.clipboard.writeText(typedText);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  // Reset/Clear board
  const handleClearBoard = () => {
    setBoardHistory((prev) => [...prev, typedText]);
    setTypedText("");
  };

  // Undo last action
  const handleUndo = () => {
    if (boardHistory.length === 0) return;
    const prevHistory = [...boardHistory];
    const item = prevHistory.pop();
    setTypedText(item || "");
    setBoardHistory(prevHistory);
  };

  const handleSaveEquation = () => {
    if (!typedText.trim()) return;
    setSavedEquations((prev) => [typedText.trim(), ...prev]);
  };

  return (
    <div className="flex flex-col h-full bg-[#090b0f] border border-slate-800/80 rounded-2xl overflow-hidden shadow-2xl relative select-none">
      
      {/* Top Header controls */}
      <div className="bg-slate-900/90 px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></div>
          <span className="font-mono text-xs text-rose-400 font-bold tracking-widest uppercase flex items-center gap-1.5">
            <Clipboard className="w-3.5 h-3.5" />
            ডিজিটাল ইকুয়েশন ও টাইপিং বোর্ড
          </span>
          {slideTopic && (
            <span className="hidden sm:inline text-[11px] text-slate-400 border-l border-slate-850 pl-2">
              টপিক: {slideTopic}
            </span>
          )}
        </div>

        {/* Action button bar */}
        <div className="flex items-center gap-2">
          {/* Sidebar Toggle Button */}
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition active:scale-95 border ${
              showSidebar 
                ? "bg-rose-950/45 text-rose-300 border-rose-900/30 hover:bg-rose-950/70" 
                : "bg-amber-500/10 text-amber-300 border-amber-500/20 hover:bg-amber-500/15 animate-pulse"
            }`}
            title={showSidebar ? "টুল ও কিবোর্ড প্যানেল বন্ধ করুন (গড়ুন ফুলস্ক্রীন)" : "টুল ও কিবোর্ড প্যানেল খুলুন"}
          >
            {showSidebar ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showSidebar ? "টুলস লুকান" : "টুলস দেখান (Open Tools)"}</span>
          </button>

          <button
            onClick={handleUndo}
            disabled={boardHistory.length === 0}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-850 hover:bg-slate-800 disabled:opacity-30 text-xs text-slate-200 transition font-bold"
            title="পূর্ববর্তী লেখায় ফিরে যান (Undo)"
          >
            <Undo className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">পূর্বাবস্থা</span>
          </button>
          
          <button
            onClick={handleClearBoard}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-850/80 hover:bg-red-950 hover:text-red-200 text-slate-300 transition text-xs font-bold"
            title="সম্পূর্ণ পরিষ্কার করুন"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>মুছুন</span>
          </button>
        </div>
      </div>

      {/* Main Panel Content Area */}
      <div className="flex flex-col lg:flex-row flex-1 min-h-0">
        
        {/* Left main text writing pane */}
        <div className="flex-1 flex flex-col p-4 bg-[#0a0c11] relative border-b lg:border-b-0 lg:border-r border-slate-800/60 transition-all duration-300">
          
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono tracking-widest font-bold text-slate-500 uppercase">
                বোর্ড রাইটিং স্ক্রিন (Write Below)
              </span>
            </div>

            {/* Selected font selector */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-slate-500">ফন্ট:</span>
              <select
                value={selectedFont}
                onChange={(e) => setSelectedFont(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded px-2 py-0.5 text-xs text-slate-300 outline-none"
              >
                {fonts.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Interactive Text Area with the active font classes */}
          <div className="flex-1 relative flex flex-col min-h-[160px] lg:min-h-0">
            <textarea
              ref={textareaRef}
              value={typedText}
              onChange={handleTextareaChange}
              placeholder="এখানে লিখুন... (যেমন: q^2 টাইপ করলে q² হয়ে যাবে!)"
              className={`w-full flex-1 p-4 bg-slate-950 text-slate-100 border border-slate-800/80 rounded-xl focus:border-rose-900 focus:ring-1 focus:ring-rose-900 outline-none resize-none text-base font-medium leading-relaxed font-sans selection:bg-rose-500 selection:text-white ${
                fonts.find((f) => f.id === selectedFont)?.className || ""
              }`}
            />
            
            {/* Typing Indicator / Mode details */}
            <div className="absolute bottom-2.5 right-3 text-[10px] font-mono text-slate-500 bg-slate-950/80 px-2 py-1 rounded border border-slate-900">
              {typingMode === "banglish" ? (
                <span className="text-rose-400">⚡ বাংলিশ ফনেটিক অন</span>
              ) : (
                <span>ইংলিশ মোড</span>
              )}
            </div>
          </div>

          {/* Quick math symbol bar (Inserts with cursor alignment) */}
          <div className="mt-3">
            <span className="text-[10px] font-mono tracking-widest font-bold text-slate-500 uppercase block mb-1.5">
              ক্লিক করে গণিত সংকেত ও চলক বসান (Math Assistant Symbols)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {mathSymbols.map((item) => (
                <button
                  key={item.glyph}
                  onClick={() => insertTextAtCursor(item.glyph)}
                  className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-xs font-mono font-bold text-rose-300 transition hover:border-slate-700 active:scale-95"
                  title={item.desc}
                >
                  {item.glyph}
                </button>
              ))}
            </div>
          </div>

          {/* Special Shorthand sentences for typing SSC answers */}
          <div className="mt-3">
            <div className="flex flex-wrap gap-1.5">
              {mathShorthands.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => insertTextAtCursor(item.char)}
                  className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-900 text-[10px] font-medium text-slate-400 border border-slate-850/80 transition active:scale-95 text-left"
                >
                  + {item.label}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Settings & Controls Sidebar side pane (laptop focus) */}
        {showSidebar && (
          <div className="w-full lg:w-96 bg-[#07080c] flex flex-col border-t lg:border-t-0 lg:border-l border-slate-800 transition-all duration-300">
            
            {/* Sidebar Tab Selector Buttons */}
            <div className="flex border-b border-slate-800 bg-[#0c0d12]">
              <button
                onClick={() => setSidebarTab("sandbox")}
                className={`flex-1 py-3 text-xs font-bold transition flex items-center justify-center gap-1.5 border-b-2 ${
                  sidebarTab === "sandbox" 
                    ? "border-rose-500 text-rose-300 bg-[#090a0f]" 
                    : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
                }`}
              >
                <Keyboard className="w-3.5 h-3.5 text-orange-400" />
                <span>⌨️ বাংলিশ কিবোর্ড</span>
              </button>
              
              <button
                onClick={() => setSidebarTab("helpers")}
                className={`flex-1 py-3 text-xs font-bold transition flex items-center justify-center gap-1.5 border-b-2 ${
                  sidebarTab === "helpers" 
                    ? "border-rose-500 text-rose-300 bg-[#090a0f]" 
                    : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                <span>📐 টেমপ্লেট</span>
              </button>
              
              <button
                onClick={() => setSidebarTab("history")}
                className={`flex-1 py-3 text-xs font-bold transition flex items-center justify-center gap-1.5 border-b-2 ${
                  sidebarTab === "history" 
                    ? "border-rose-500 text-rose-300 bg-[#090a0f]" 
                    : "border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
                }`}
              >
                <Settings className="w-3.5 h-3.5 text-emerald-400" />
                <span>📜 হিস্ট্রি ও সেটআপ</span>
              </button>
            </div>

            {/* Sidebar Dynamic Tab View contents */}
            <div className="p-4 flex flex-col justify-between flex-1 gap-4 overflow-y-auto max-h-[500px] lg:max-h-none">
              
              {/* Tab 1: Keyboard translit sandbox logic */}
              {sidebarTab === "sandbox" && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="bg-slate-900/60 p-3.5 rounded-xl border border-rose-950/40 shadow-inner">
                    <span className="text-xs font-bold text-rose-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
                      বাংলিশ টাইপিং স্যান্ডবক্স
                    </span>
                    
                    <div className="space-y-2.5">
                      {/* Keyboard Model Selector */}
                      <div>
                        <label className="text-[10px] text-slate-400 font-medium mb-1 block">কিবোর্ড ট্রান্সলিট মডেল সিলেক্ট করুন:</label>
                        <select
                          value={selectedKeyboardModel}
                          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                            setSelectedKeyboardModel(e.target.value as any);
                          }}
                          className="w-full bg-[#0a0c11] border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-rose-900 font-sans cursor-pointer transition hover:border-slate-700"
                        >
                          <option value="avro">🌟 ১. অভ্র ফোনেটিক (Avro Premium)</option>
                          <option value="syllable">📐 ২. পাঠ্যবই গাণিতিক সিলেবল (Syllabic)</option>
                          <option value="casual">💬 ৩. ক্যাজুয়াল বাংলিশ (Conversational)</option>
                          <option value="direct">🔤 ৪. সরাসরি বর্ণ ম্যাপিং (Raw Mapper)</option>
                          <option value="ai">🔮 ৫. এআই ট্রান্সলিট (Gemini AI Smart)</option>
                        </select>
                      </div>

                      {/* User Input box for Banglish word */}
                      <div>
                        <label className="text-[10px] text-slate-400 font-medium mb-1 block">বাংলিশে এখানে টাইপ করুন (Type Banglish):</label>
                        <textarea
                          value={sandboxInput}
                          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setSandboxInput(e.target.value)}
                          placeholder={
                            selectedKeyboardModel === "ai" 
                              ? "যেমন: shono shoja kotha boli, class ready"
                              : "যেমন: ami, borgo, nirnoy..."
                          }
                          className="w-full bg-[#040508] text-slate-100 border border-slate-850 rounded-lg p-2 text-xs font-sans placeholder-slate-600 focus:border-rose-950 min-h-[60px] outline-none"
                        />
                      </div>

                      {/* Realtime preview output */}
                      {sandboxInput && (
                        <div className="bg-[#05060b] border border-slate-850 rounded-lg p-2.5 animate-fadeIn">
                          <span className="text-[10px] text-rose-500 font-bold uppercase tracking-wider block mb-1">কনভার্টেড বাংলা আউটপুট:</span>
                          <p className="text-sm font-semibold text-orange-200 leading-relaxed break-words font-sans">{sandboxConversionPreview}</p>
                          
                          {selectedKeyboardModel === "ai" && (
                            <button
                              onClick={handleAiTransliterate}
                              disabled={isAiTranslating}
                              className="mt-2 w-full py-1.5 bg-rose-600/25 hover:bg-rose-500/20 text-rose-300 rounded-md text-[10px] font-bold border border-rose-500/30 transition active:scale-95 disabled:opacity-40"
                            >
                              {isAiTranslating ? "এআই অনুবাদ করা হচ্ছে..." : "🔮 স্মার্ট এআই দিয়ে রূপান্তর করুন"}
                            </button>
                          )}
                        </div>
                      )}

                      {/* Action insert button */}
                      <button
                        onClick={handleAppendFromSandbox}
                        disabled={!sandboxConversionPreview || sandboxConversionPreview.startsWith("অনুবাদ করার জন্য")}
                        className="w-full py-2 bg-gradient-to-r from-rose-700 to-amber-700 hover:from-rose-600 hover:to-amber-600 disabled:from-slate-900 disabled:to-slate-900 disabled:opacity-30 disabled:text-slate-600 text-white font-bold rounded-lg text-xs transition active:scale-95 flex items-center justify-center gap-1"
                      >
                        <PenTool className="w-3.5 h-3.5" />
                        <span>ホワイトボード / বোর্ডে যোগ করুন</span>
                      </button>
                    </div>
                  </div>

                  {/* Direct keyboard mode settings */}
                  <div className="p-3.5 bg-[#0a0c11] rounded-xl border border-slate-850">
                    <span className="text-xs font-bold text-slate-350 block mb-2">কীবোর্ড মোড (বোর্ডে ডিরেক্ট টাইপিং):</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setTypingMode("banglish")}
                        className={`flex flex-col items-center justify-center py-2 rounded-lg text-xs font-bold transition border ${
                          typingMode === "banglish"
                            ? "bg-rose-500/10 border-rose-500/40 text-rose-300 shadow-md"
                            : "bg-slate-900/60 border-slate-800 text-slate-405 hover:bg-slate-900"
                        }`}
                      >
                        <Keyboard className="w-3.5 h-3.5 mb-1" />
                        <span>বাংলিশ মোড</span>
                      </button>

                      <button
                        onClick={() => setTypingMode("english")}
                        className={`flex flex-col items-center justify-center py-2 rounded-lg text-xs font-bold transition border ${
                          typingMode === "english"
                            ? "bg-rose-500/10 border-rose-500/40 text-rose-300 shadow-md"
                            : "bg-slate-900/60 border-slate-800 text-slate-405 hover:bg-slate-900"
                        }`}
                      >
                        <Type className="w-3.5 h-3.5 mb-1" />
                        <span>ইংলিশ মোড</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Templates and math helper symbols */}
              {sidebarTab === "helpers" && (
                <div className="space-y-4 animate-fadeIn">
                  {/* Quick Template inserters */}
                  <div>
                    <div className="flex items-center gap-1.5 mb-2">
                      <BookOpen className="w-3.5 h-3.5 text-rose-450" />
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        সহজ কুইক টেমপ্লেট
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-1.5">
                      {quickTemplates.map((t, idx) => (
                        <button
                          key={idx}
                          onClick={() => insertTextAtCursor(t.text)}
                          className="p-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-850 text-left rounded-lg text-[11px] font-medium text-slate-300 transition hover:border-rose-900/30 truncate active:scale-95"
                          title={t.text}
                        >
                          {t.label}: <span className="font-mono text-[10px] text-rose-400 pl-1">{t.text}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Secondary Symbols palette for more workspace comfort */}
                  <div className="p-3 bg-[#0a0c11] rounded-xl border border-slate-850">
                    <span className="text-[10px] font-mono tracking-widest font-bold text-slate-500 uppercase block mb-1.5">
                      ম্যাথ প্রতীক কোডবক্স
                    </span>
                    <div className="grid grid-cols-5 gap-1.5">
                      {mathSymbols.map((item) => (
                        <button
                          key={item.glyph}
                          onClick={() => insertTextAtCursor(item.glyph)}
                          className="py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 rounded text-xs font-mono font-bold text-rose-350 transition active:scale-95"
                          title={item.desc}
                        >
                          {item.glyph}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Saved History logs and setup option */}
              {sidebarTab === "history" && (
                <div className="space-y-4 animate-fadeIn flex flex-col h-full justify-between">
                  <div>
                    {/* Automatic exponent checkbox */}
                    <div className="mb-4 p-3.5 bg-[#0a0c11] border border-slate-850 rounded-xl">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs font-bold text-slate-300">অটো পাওয়ার জেনারেটর</span>
                        <input
                          type="checkbox"
                          checked={autoPowerConvert}
                          onChange={(e) => setAutoPowerConvert(e.target.checked)}
                          className="w-4 h-4 accent-rose-500 cursor-pointer"
                          id="auto-power"
                        />
                      </div>
                      <label htmlFor="auto-power" className="text-[10px] text-slate-500 leading-relaxed block cursor-pointer">
                        ল্যাপটপ থেকে `q^2` টাইপ করলে সাথে সাথে `q²` এবং `x^3` টাইপ করলে `x³` এ রুপান্তর হবে। এই সিস্টেম সহজে বীজগণিতীয় ঘাত লিখতে সাহায্য করে।
                      </label>
                    </div>

                    {/* Saved converted list log */}
                    <div className="border-t border-slate-850/60 pt-3">
                      <span className="text-[10px] font-semibold text-slate-500 tracking-wider uppercase block mb-2">
                        সেভকৃত ইকুয়েশন রেকর্ড ({savedEquations.length})
                      </span>
                      
                      {savedEquations.length === 0 ? (
                        <p className="text-[10px] text-slate-600 italic pl-1 leading-relaxed">
                          কোনো ইকুয়েশন সেভ করা হয়নি।
                        </p>
                      ) : (
                        <div className="overflow-y-auto space-y-1.5 max-h-[160px] pr-1">
                          {savedEquations.map((text, idx) => (
                            <div
                              key={idx}
                              className="bg-slate-950 border border-slate-850 p-2 rounded-lg text-[11px] text-slate-300 font-mono flex items-center justify-between group"
                            >
                              <span className="truncate flex-1 font-sans font-medium">{text}</span>
                              <button
                                onClick={() => {
                                  navigator.clipboard.writeText(text);
                                  setCopiedNotification(true);
                                  setTimeout(() => setCopiedNotification(false), 2000);
                                }}
                                className="text-slate-500 hover:text-slate-300 p-0.5 active:scale-95 transition ml-2"
                                title="কপি করুন"
                              >
                                <Clipboard className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Main export section actions at bottom */}
                  <div className="pt-4 border-t border-slate-800 space-y-2 mt-auto">
                    <button
                      onClick={handleCopyToClipboard}
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 hover:from-red-500 hover:to-orange-400 text-white font-bold rounded-xl shadow-lg active:scale-[0.98] transition text-xs"
                    >
                      <Clipboard className="w-4 h-4" />
                      <span>ক্লাসের সমাধান কপি করুন</span>
                    </button>
                    
                    <button
                      onClick={handleSaveEquation}
                      className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-slate-905 hover:bg-slate-850 text-slate-200 border border-slate-800 rounded-xl transition text-xs active:scale-[0.98]"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
                      <span>ইকুয়েশন হিস্ট্রিতে সেভ করুন</span>
                    </button>

                    {/* Status copy tooltip notice */}
                    {copiedNotification && (
                      <div className="mt-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-2 rounded-lg text-[10px] font-medium flex items-center justify-center gap-1.5 animate-fadeIn">
                        <Check className="w-3.5 h-3.5" />
                        ক্লিপবোর্ডে কপি সম্পন্ন হয়েছে!
                      </div>
                    )}
                  </div>

                </div>
              )}

            </div>
          </div>
        )}
      </div>

      {/* Banglish Guide Sheet modal/tooltip footer */}
      <footer className="bg-slate-950 px-4 py-2 border-t border-slate-900 text-center flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-slate-500 leading-none">
        <span className="font-bold text-slate-400">বাংলিশ ও ইকুয়েশন টিপস:</span>
        <span>ami &rarr; আমি</span>
        <span>borgo &rarr; বর্গ</span>
        <span>gonit &rarr; গণিত</span>
        <span>man &rarr; মান</span>
        <span>nirnoy &rarr; নির্ণয়</span>
        <span>q^2 &rarr; q²</span>
        <span>x^3 &rarr; x³</span>
      </footer>

    </div>
  );
}
