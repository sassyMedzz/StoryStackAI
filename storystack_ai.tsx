import React, { useState, useEffect, useRef } from 'react';
import { 
  Code2, Sparkles, BookOpen, GitMerge, LayoutList, 
  HelpCircle, Copy, Download, Play, RefreshCw, 
  Settings, Loader2, Volume2, Image as ImageIcon, CheckCircle2, AlertCircle
} from 'lucide-react';

// API Keys (Injected by environment)
const apiKey = ""; 

// --- Constants & Demo Data ---
const LANGUAGES = ['Python', 'Java', 'C'];
const TONES = ['Story-like', 'Normal', 'Dramatic', 'Funny', 'Folktale', 'Adventure', 'Detective'];
const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'];

const DEMO_SNIPPETS = {
  Python: `def fibonacci(n):\n    if n <= 1:\n        return n\n    else:\n        return fibonacci(n-1) + fibonacci(n-2)\n\nprint(fibonacci(5))`,
  Java: `public class Main {\n    public static void main(String[] args) {\n        int[] arr = {64, 34, 25, 12, 22, 11, 90};\n        for (int i = 0; i < arr.length-1; i++) {\n            for (int j = 0; j < arr.length-i-1; j++) {\n                if (arr[j] > arr[j+1]) {\n                    int temp = arr[j];\n                    arr[j] = arr[j+1];\n                    arr[j+1] = temp;\n                }\n            }\n        }\n    }\n}`,
  C: `#include <stdio.h>\n\nint main() {\n    int n = 29;\n    int isPrime = 1;\n    for (int i = 2; i <= n / 2; ++i) {\n        if (n % i == 0) {\n            isPrime = 0;\n            break;\n        }\n    }\n    return 0;\n}`
};

// --- Custom Mermaid Component with Premium Styling ---
const FlowchartViewer = ({ chartCode }) => {
  const containerRef = useRef(null);
  const [svgContent, setSvgContent] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!chartCode) return;
    let isMounted = true;

    const renderChart = async () => {
      try {
        setError(false);
        // Dynamically load Mermaid if not present
        if (!window.mermaid) {
          const script = document.createElement('script');
          script.src = 'https://cdn.jsdelivr.net/npm/mermaid@10.6.1/dist/mermaid.min.js';
          script.async = true;
          document.body.appendChild(script);
          await new Promise((resolve, reject) => {
            script.onload = resolve;
            script.onerror = reject;
          });
        }

        window.mermaid.initialize({
          startOnLoad: false,
          theme: 'base',
          themeVariables: {
            darkMode: true,
            background: 'transparent',
            primaryColor: '#0ea5e9', // Sky 500
            primaryTextColor: '#ffffff',
            primaryBorderColor: '#38bdf8', // Sky 400
            lineColor: '#64748b', // Slate 500
            secondaryColor: '#8b5cf6', // Violet 500
            tertiaryColor: '#1e293b',
            clusterBkg: '#0f172a', // Slate 900
            clusterBorder: '#334155',
            nodeBkg: '#1e293b', // Slate 800
            nodeBorder: '#0ea5e9',
            fontFamily: '"Inter", system-ui, sans-serif',
            fontSize: '14px',
          },
          flowchart: {
            htmlLabels: true,
            curve: 'basis', // Smooth, beautiful curves
            padding: 20,
          }
        });

        // Ensure unique ID for rerenders
        const id = `mermaid-graph-${Date.now()}`;
        
        // Clean the markdown wrapper if AI included it
        const cleanCode = chartCode.replace(/```mermaid\n?/g, '').replace(/```\n?/g, '').trim();
        
        const { svg } = await window.mermaid.render(id, cleanCode);
        
        if (isMounted) {
          setSvgContent(svg);
        }
      } catch (err) {
        console.error("Mermaid Render Error:", err);
        if (isMounted) setError(true);
      }
    };

    renderChart();
    return () => { isMounted = false; };
  }, [chartCode]);

  return (
    <div className="relative w-full h-full min-h-[400px] flex flex-col rounded-xl overflow-hidden border border-slate-700 bg-slate-900 shadow-2xl">
      {/* Mac-like Header */}
      <div className="h-10 w-full bg-slate-800/80 border-b border-slate-700 flex items-center px-4 justify-between backdrop-blur-sm z-10">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
        </div>
        <span className="text-xs font-medium text-slate-400 tracking-wider uppercase flex items-center gap-2">
          <GitMerge size={14} /> Logic Flow Map
        </span>
        <div className="w-12"></div> {/* Spacer for symmetry */}
      </div>

      {/* Interactive Canvas Area */}
      <div className="flex-1 overflow-auto p-8 custom-scrollbar flex justify-center items-start bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800/50 via-slate-900 to-slate-900 relative">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)] pointer-events-none"></div>

        {error ? (
          <div className="flex flex-col items-center justify-center text-rose-400 h-full gap-3 mt-20 relative z-10">
            <AlertCircle size={40} className="animate-pulse opacity-80" />
            <p className="font-medium text-lg">Unable to visualize this logic.</p>
            <p className="text-sm opacity-70 text-slate-400">The code might be too complex or the AI generated invalid syntax.</p>
          </div>
        ) : svgContent ? (
          <div 
            className="mermaid-wrapper transition-transform duration-500 hover:scale-[1.02] relative z-10"
            dangerouslySetInnerHTML={{ __html: svgContent }} 
          />
        ) : (
          <div className="flex items-center justify-center h-full mt-20 relative z-10">
            <Loader2 className="animate-spin text-sky-500 mr-3" size={28} />
            <span className="text-slate-400 font-medium">Drawing logic paths...</span>
          </div>
        )}
      </div>

      {/* Custom CSS for Mermaid & Scrollbars */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 10px; height: 10px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: #0f172a; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 5px; border: 2px solid #0f172a; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #475569; }
        
        .mermaid-wrapper svg {
          max-width: none !important;
          height: auto;
          filter: drop-shadow(0 10px 15px rgba(0, 0, 0, 0.5));
        }
        
        /* Node Enhancements */
        .node rect, .node circle, .node ellipse, .node polygon, .node path {
          stroke-width: 2px;
          rx: 8px; /* Rounded corners for all */
          ry: 8px;
          transition: all 0.3s ease;
        }
        .node:hover rect, .node:hover circle, .node:hover ellipse, .node:hover polygon, .node:hover path {
          fill: #0284c7 !important; /* Sky 600 hover */
          stroke: #7dd3fc !important; /* Sky 300 border hover */
          transform: translateY(-2px);
          cursor: pointer;
        }
        .node .label { color: #f8fafc !important; font-weight: 500; }
        
        /* Edge/Arrow Enhancements */
        .edgePath .path { stroke-width: 2.5px; stroke: #64748b; opacity: 0.8; }
        .edgeLabel { background-color: #1e293b !important; color: #cbd5e1 !important; border-radius: 4px; padding: 2px 6px; font-size: 12px; }
        .marker { fill: #64748b !important; stroke: #64748b !important; }
      `}} />
    </div>
  );
};


// --- Main Application ---
export default function App() {
  // State
  const [code, setCode] = useState(DEMO_SNIPPETS.Python);
  const [language, setLanguage] = useState('Python');
  const [tone, setTone] = useState('Story-like');
  const [difficulty, setDifficulty] = useState('Beginner');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  
  const [result, setResult] = useState(null);
  const [audioUrl, setAudioUrl] = useState(null);
  const [imageUrl, setImageUrl] = useState(null);
  
  const [activeTab, setActiveTab] = useState('story'); // 'story', 'logic', 'flowchart', 'quiz'
  const [copiedSection, setCopiedSection] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Auto-update code when demo language changes (only if code matches a demo snippet)
  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setLanguage(newLang);
    if (Object.values(DEMO_SNIPPETS).includes(code) || code.trim() === '') {
      setCode(DEMO_SNIPPETS[newLang]);
    }
  };

  const handleCopy = (text, section) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(section);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  // 1. Core Generation (Text/JSON)
  const generateExplanation = async () => {
    if (!code.trim()) {
      setErrorMsg("Please enter some code first.");
      return;
    }
    
    setIsGenerating(true);
    setErrorMsg('');
    setResult(null);
    setAudioUrl(null);
    setImageUrl(null);
    setActiveTab('story');

    const prompt = `
      You are an expert programming teacher. Analyze this ${language} code.
      Difficulty Level: ${difficulty}.
      Narrative Tone: ${tone}.
      
      Respond EXACTLY with a JSON object in this format (no markdown formatting outside the JSON):
      {
        "storyTitle": "A catchy title for the story",
        "story": "A complete, engaging narrative explaining the code logic based on the tone and difficulty. Use metaphors and characters.",
        "logicSteps": ["step 1", "step 2", "step 3"],
        "flowchart": "A valid Mermaid.js graph TD diagram string. Use beautiful node shapes: ([Process]), {Condition}, [(Data)], ((Start/End)). Use descriptive edge labels.",
        "quiz": [
          { "question": "Q1?", "options": ["A", "B", "C"], "answer": "A" },
          { "question": "Q2?", "options": ["A", "B", "C"], "answer": "B" }
        ],
        "imagePrompt": "A highly detailed, cinematic midjourney style prompt describing a visual scene representing the metaphor of this story. Ensure it is entirely safe and appropriate."
      }
      
      Code to analyze:
      \n\n${code}
    `;

    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" }
        })
      });

      if (!response.ok) throw new Error("API Request Failed");
      const data = await response.json();
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!rawText) throw new Error("Empty response from AI");
      
      const parsedResult = JSON.parse(rawText);
      setResult(parsedResult);
      
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to generate explanation. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  // 2. Audio Generation (TTS)
  const generateAudio = async () => {
    if (!result?.story || isGeneratingAudio) return;
    setIsGeneratingAudio(true);
    
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `Read this enthusiastically: ${result.storyTitle}. ${result.story}` }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Aoede" } } }
          },
          model: "gemini-2.5-flash-preview-tts"
        })
      });

      if (!response.ok) throw new Error("TTS Failed");
      const data = await response.json();
      const base64Audio = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      const mimeType = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.mimeType || 'audio/L16';
      
      if (base64Audio) {
        // Convert PCM L16 to playable WAV (simplified approach, often browsers can play the data URI if MIME is supported, otherwise requires WAV header manipulation. For this environment, we attempt a direct data URI or fall back to standard browser audio capabilities)
        // Note: Actual L16 playback requires Web Audio API decoding in some browsers, but let's try direct assignment first or assume standard output.
        // For standard base64 audio response from Gemini TTS:
        const binaryString = atob(base64Audio);
        const len = binaryString.length;
        const bytes = new Uint8Array(len);
        for (let i = 0; i < len; i++) {
          bytes[i] = binaryString.charCodeAt(i);
        }
        
        // Construct WAV header for 24kHz, 1 channel, 16-bit (standard for this API)
        const sampleRate = 24000;
        const numChannels = 1;
        const bitsPerSample = 16;
        const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
        const blockAlign = numChannels * (bitsPerSample / 8);
        const dataSize = bytes.length;
        const buffer = new ArrayBuffer(44 + dataSize);
        const view = new DataView(buffer);
        
        const writeString = (view, offset, string) => {
            for (let i = 0; i < string.length; i++) { view.setUint8(offset + i, string.charCodeAt(i)); }
        };
        
        writeString(view, 0, 'RIFF');
        view.setUint32(4, 36 + dataSize, true);
        writeString(view, 8, 'WAVE');
        writeString(view, 12, 'fmt ');
        view.setUint32(16, 16, true); // Subchunk1Size
        view.setUint16(20, 1, true); // AudioFormat
        view.setUint16(22, numChannels, true); // NumChannels
        view.setUint32(24, sampleRate, true); // SampleRate
        view.setUint32(28, byteRate, true); // ByteRate
        view.setUint16(32, blockAlign, true); // BlockAlign
        view.setUint16(34, bitsPerSample, true); // BitsPerSample
        writeString(view, 36, 'data');
        view.setUint32(40, dataSize, true);
        
        // Copy PCM data
        const out = new Uint8Array(buffer, 44);
        out.set(bytes);
        
        const blob = new Blob([view], { type: 'audio/wav' });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
      }
    } catch (err) {
      console.error("Audio error:", err);
      setErrorMsg("Failed to generate narration audio.");
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  // 3. Image Generation
  const generateIllustration = async () => {
    if (!result?.imagePrompt || isGeneratingImage) return;
    setIsGeneratingImage(true);
    
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instances: { prompt: result.imagePrompt },
          parameters: { sampleCount: 1 }
        })
      });

      if (!response.ok) throw new Error("Image Generation Failed");
      const data = await response.json();
      const base64Image = data.predictions?.[0]?.bytesBase64Encoded;
      
      if (base64Image) {
        setImageUrl(`data:image/png;base64,${base64Image}`);
      }
    } catch (err) {
      console.error("Image error:", err);
      setErrorMsg("Failed to generate illustration.");
    } finally {
      setIsGeneratingImage(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1c] text-slate-200 font-sans selection:bg-sky-500/30 overflow-x-hidden">
      {/* Background ambient glows */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-sky-900/20 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-slate-800 bg-[#0a0f1c]/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-sky-400 to-indigo-500 p-2 rounded-xl shadow-lg shadow-sky-500/20">
            <Sparkles className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              StoryStack <span className="text-sky-400">AI</span>
            </h1>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold mt-0.5">Educational Code Transformer</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-slate-400 bg-slate-900/50 px-4 py-2 rounded-full border border-slate-800">
          <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> System Online</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 max-w-[1600px] mx-auto p-6 lg:p-8 flex flex-col lg:flex-row gap-8 min-h-[calc(100vh-100px)]">
        
        {/* LEFT PANEL: Input */}
        <section className="w-full lg:w-1/3 flex flex-col gap-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm shadow-xl flex flex-col h-full">
            <div className="flex items-center gap-2 mb-6 text-slate-300">
              <Settings size={18} className="text-sky-400" />
              <h2 className="text-lg font-semibold">Configuration</h2>
            </div>

            <div className="space-y-5">
              {/* Language Selector */}
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Programming Language</label>
                <div className="relative">
                  <select 
                    value={language}
                    onChange={handleLanguageChange}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 appearance-none focus:outline-none focus:border-sky-500 transition-colors"
                  >
                    {LANGUAGES.map(lang => <option key={lang} value={lang}>{lang}</option>)}
                  </select>
                  <Code2 size={16} className="absolute right-4 top-3.5 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Settings Row */}
              <div className="flex gap-4">
                <div className="w-1/2">
                  <label className="block text-sm font-medium text-slate-400 mb-2">Tone</label>
                  <select 
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 appearance-none focus:outline-none focus:border-sky-500 transition-colors"
                  >
                    {TONES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="w-1/2">
                  <label className="block text-sm font-medium text-slate-400 mb-2">Difficulty</label>
                  <select 
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-4 py-3 appearance-none focus:outline-none focus:border-sky-500 transition-colors"
                  >
                    {DIFFICULTIES.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
              </div>

              {/* Code Editor */}
              <div className="flex-1 flex flex-col mt-4">
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-medium text-slate-400">Source Code</label>
                  <button 
                    onClick={() => setCode('')}
                    className="text-xs text-rose-400 hover:text-rose-300 transition-colors"
                  >
                    Clear
                  </button>
                </div>
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder={`Paste your ${language} code here...`}
                  className="w-full h-64 lg:h-full bg-slate-950/80 border border-slate-800 text-sky-100 font-mono text-sm p-4 rounded-xl focus:outline-none focus:border-sky-500/50 resize-none custom-scrollbar transition-all"
                  spellCheck="false"
                />
              </div>

              {/* Action Button */}
              <button
                onClick={generateExplanation}
                disabled={isGenerating || !code.trim()}
                className="w-full bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold py-4 rounded-xl shadow-lg shadow-sky-500/25 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
              >
                {isGenerating ? (
                  <><Loader2 className="animate-spin" size={20} /> Analyzing Logic...</>
                ) : (
                  <><Sparkles size={20} /> Transform to Story</>
                )}
              </button>

              {errorMsg && (
                <div className="mt-3 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-sm flex items-center gap-2">
                  <AlertCircle size={16} /> {errorMsg}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* RIGHT PANEL: Output Container */}
        <section className="w-full lg:w-2/3 flex flex-col">
          {!result && !isGenerating ? (
            <div className="h-full border-2 border-dashed border-slate-800 rounded-3xl flex flex-col items-center justify-center text-slate-500 bg-slate-900/20 backdrop-blur-sm p-10 text-center min-h-[400px]">
              <div className="bg-slate-800/50 p-6 rounded-full mb-6">
                <LayoutList size={48} className="text-slate-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-400 mb-2">Awaiting Code</h3>
              <p className="max-w-md text-slate-500">Paste some code and click transform. We will generate a story, logic breakdown, flowchart, and interactive quiz.</p>
            </div>
          ) : isGenerating ? (
            <div className="h-full border border-slate-800 rounded-3xl flex flex-col items-center justify-center bg-slate-900/40 backdrop-blur-sm min-h-[400px]">
               <div className="relative">
                  <div className="w-20 h-20 border-4 border-sky-500/20 rounded-full animate-ping absolute"></div>
                  <div className="w-20 h-20 border-4 border-t-sky-500 border-r-indigo-500 border-b-sky-500/10 border-l-sky-500/10 rounded-full animate-spin"></div>
               </div>
               <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-indigo-400 mt-8 mb-2">Crafting your explanation</h3>
               <p className="text-slate-500 animate-pulse">Analyzing syntax • Building narrative • Drawing graphs</p>
            </div>
          ) : (
            <div className="flex-1 flex flex-col min-h-0 bg-slate-900/60 border border-slate-800 rounded-3xl overflow-hidden backdrop-blur-sm shadow-2xl">
              
              {/* TABS HEADER */}
              <div className="flex border-b border-slate-700 bg-slate-800/50 p-2 gap-2 overflow-x-auto custom-scrollbar">
                {[
                  { id: 'story', icon: BookOpen, label: 'Story' },
                  { id: 'logic', icon: LayoutList, label: 'Logic Steps' },
                  { id: 'flowchart', icon: GitMerge, label: 'Flowchart' },
                  { id: 'quiz', icon: HelpCircle, label: 'Quiz' },
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all whitespace-nowrap flex-1 justify-center
                      ${activeTab === tab.id 
                        ? 'bg-gradient-to-r from-sky-500/20 to-indigo-500/20 text-sky-300 border border-sky-500/30 shadow-inner' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50 border border-transparent'}`}
                  >
                    <tab.icon size={18} /> {tab.label}
                  </button>
                ))}
              </div>

              {/* TAB CONTENT AREA */}
              <div className="flex-1 overflow-auto custom-scrollbar p-6 lg:p-8 relative">
                
                {/* --- STORY TAB --- */}
                {activeTab === 'story' && (
                  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex justify-between items-start gap-4">
                      <h2 className="text-3xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">{result.storyTitle}</h2>
                      <div className="flex gap-2">
                        <button onClick={() => handleCopy(result.story, 'story')} className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors border border-slate-700" title="Copy Story">
                          {copiedSection === 'story' ? <CheckCircle2 size={18} className="text-emerald-400" /> : <Copy size={18} />}
                        </button>
                      </div>
                    </div>

                    {/* Multimodal Actions */}
                    <div className="flex flex-wrap gap-4 py-4 border-y border-slate-800">
                      <button 
                        onClick={generateAudio}
                        disabled={isGeneratingAudio || !!audioUrl}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${audioUrl ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/30'}`}
                      >
                        {isGeneratingAudio ? <Loader2 size={16} className="animate-spin" /> : audioUrl ? <Volume2 size={16} /> : <Play size={16} />}
                        {isGeneratingAudio ? 'Generating Voice...' : audioUrl ? 'Audio Ready' : 'Listen to Story'}
                      </button>

                      <button 
                        onClick={generateIllustration}
                        disabled={isGeneratingImage || !!imageUrl}
                        className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${imageUrl ? 'bg-sky-500/20 text-sky-400 border border-sky-500/30' : 'bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30 hover:bg-fuchsia-500/30'}`}
                      >
                         {isGeneratingImage ? <Loader2 size={16} className="animate-spin" /> : imageUrl ? <ImageIcon size={16} /> : <Sparkles size={16} />}
                         {isGeneratingImage ? 'Drawing...' : imageUrl ? 'Illustration Ready' : 'Generate Illustration'}
                      </button>
                    </div>

                    {/* Dynamic Media rendering */}
                    {audioUrl && (
                      <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex items-center gap-4">
                        <audio controls src={audioUrl} className="w-full h-10 outline-none" />
                      </div>
                    )}
                    
                    {imageUrl && (
                      <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-slate-700 shadow-2xl">
                        <img src={imageUrl} alt="Story Illustration" className="w-full h-full object-cover" />
                      </div>
                    )}

                    <div className="prose prose-invert max-w-none text-slate-300 text-lg leading-relaxed space-y-4">
                      {result.story.split('\n\n').map((paragraph, i) => (
                        <p key={i}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                )}

                {/* --- LOGIC TAB --- */}
                {activeTab === 'logic' && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold text-white">Step-by-Step Breakdown</h2>
                      <button onClick={() => handleCopy(result.logicSteps.join('\n'), 'logic')} className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors border border-slate-700">
                        {copiedSection === 'logic' ? <CheckCircle2 size={18} className="text-emerald-400" /> : <Copy size={18} />}
                      </button>
                    </div>
                    <div className="space-y-4">
                      {result.logicSteps.map((step, index) => (
                        <div key={index} className="flex gap-4 p-4 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:bg-slate-800/80 transition-colors group">
                          <div className="w-8 h-8 rounded-full bg-sky-900/50 border border-sky-500/50 text-sky-400 flex items-center justify-center font-bold shrink-0 shadow-lg shadow-sky-900/20 group-hover:scale-110 transition-transform">
                            {index + 1}
                          </div>
                          <p className="text-slate-300 mt-1 leading-relaxed">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* --- FLOWCHART TAB --- */}
                {activeTab === 'flowchart' && (
                  <div className="animate-in fade-in zoom-in-95 duration-500 h-full w-full flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                      <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <GitMerge className="text-sky-400"/> Architecture
                      </h2>
                      <p className="text-xs text-slate-400">Interactive: Scroll & Pan</p>
                    </div>
                    <div className="flex-1 min-h-[500px]">
                      <FlowchartViewer chartCode={result.flowchart} />
                    </div>
                  </div>
                )}

                {/* --- QUIZ TAB --- */}
                {activeTab === 'quiz' && (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-3xl mx-auto">
                    <div className="text-center mb-10">
                      <div className="inline-flex bg-indigo-900/30 p-4 rounded-full mb-4 border border-indigo-500/30 text-indigo-400">
                        <HelpCircle size={32} />
                      </div>
                      <h2 className="text-3xl font-bold text-white mb-2">Check Your Understanding</h2>
                      <p className="text-slate-400">Test your knowledge of the logic we just covered.</p>
                    </div>
                    
                    <div className="space-y-8">
                      {result.quiz.map((q, qIndex) => (
                        <div key={qIndex} className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 shadow-lg">
                          <h4 className="text-lg font-semibold text-sky-100 mb-4">{qIndex + 1}. {q.question}</h4>
                          <div className="space-y-3">
                            {q.options.map((opt, optIndex) => (
                              <label key={optIndex} className="flex items-center gap-3 p-3 rounded-xl border border-slate-700/50 hover:bg-slate-700/50 hover:border-slate-600 cursor-pointer transition-all group">
                                <input type="radio" name={`q-${qIndex}`} className="w-4 h-4 text-sky-500 bg-slate-900 border-slate-600 focus:ring-sky-500/50" />
                                <span className="text-slate-300 group-hover:text-slate-200">{opt}</span>
                              </label>
                            ))}
                          </div>
                          {/* Reveal Answer (Hidden via details/summary for simple UI without extra state) */}
                          <details className="mt-4 group">
                            <summary className="text-xs font-semibold text-indigo-400 cursor-pointer list-none hover:text-indigo-300 transition-colors">
                              ▶ Show Answer
                            </summary>
                            <div className="mt-3 p-3 bg-indigo-900/20 border border-indigo-500/20 rounded-lg text-indigo-200 text-sm">
                              Correct Answer: <span className="font-bold">{q.answer}</span>
                            </div>
                          </details>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
              </div>
            </div>
          )}
        </section>
      </main>
      
      {/* Footer info (Fallback note for Canvas model limitations) */}
      <footer className="text-center py-6 text-xs text-slate-600 relative z-10 border-t border-slate-800/50 mt-10">
         <p>Created dynamically. Note: Image generation utilizes the fallback gemini-2.5-flash-image-preview model due to canvas environment constraints.</p>
      </footer>
      
      {/* Global Style overrides */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 8px; height: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #475569; }
      `}} />
    </div>
  );
}