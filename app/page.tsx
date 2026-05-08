"use client";

import { useState } from "react";

const CATEGORIES = [
  "Engineering Team Performance",
  "Product Launch Readiness",
  "Customer Feedback Summary",
  "Sprint Retrospective",
  "Security Audit Summary",
];

interface InsightResponse {
  summary: string;
  keyFindings: string[];
  risks: string[];
  recommendation: string;
}

interface HistoryItem {
  id: string;
  category: string;
  timestamp: Date;
  data: InsightResponse;
}

export default function Dashboard() {
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0]);
  const [loading, setLoading] = useState(false);
  const [currentInsight, setCurrentInsight] = useState<InsightResponse | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setCurrentInsight(null);

    try {
      const response = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: selectedCategory }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch insights");
      }

      const data: InsightResponse = await response.json();
      setCurrentInsight(data);

      // Add to history
      setHistory((prev) => [
        {
          id: Math.random().toString(36).substr(2, 9),
          category: selectedCategory,
          timestamp: new Date(),
          data,
        },
        ...prev,
      ]);
    } catch (err) {
      console.error(err);
      setError("An error occurred while generating insights. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const loadFromHistory = (item: HistoryItem) => {
    setSelectedCategory(item.category);
    setCurrentInsight(item.data);
    setError(null);
  };

  return (
    <div className="flex min-h-screen bg-zinc-950">
      {/* Sidebar */}
      <aside className="w-80 border-r border-zinc-800/50 bg-zinc-900/30 flex flex-col p-6">
        <div className="mb-10">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 mb-4 border border-blue-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-100">AI Output Dashboard</h1>
          <p className="text-sm text-zinc-400 mt-1">Generate structured insights.</p>
        </div>

        <div className="space-y-6 flex-1">
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-zinc-300 mb-2">
              Topic Category
            </label>
            <div className="relative">
              <select
                id="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full appearance-none bg-zinc-950 border border-zinc-800 text-zinc-200 text-sm rounded-lg pl-4 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-zinc-500">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium py-3 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:ring-offset-2 focus:ring-offset-zinc-950 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                Generating...
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
                Generate Insights
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header / Status */}
        <header className="h-16 border-b border-zinc-800/50 flex items-center px-8 shrink-0 bg-zinc-950/50 backdrop-blur-md z-10">
          <h2 className="text-sm font-medium text-zinc-400">
            {selectedCategory}
          </h2>
        </header>

        <div className="flex-1 overflow-y-auto p-8 relative">
          <div className="absolute top-[20%] right-[10%] w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"></div>

          <div className="max-w-3xl mx-auto space-y-8 relative">
            {error && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-in fade-in">
                {error}
              </div>
            )}

            {/* Skeleton Loader */}
            {loading && !currentInsight && (
              <div className="space-y-6 animate-pulse">
                <div className="p-6 rounded-2xl border border-zinc-800/50 bg-zinc-900/30">
                  <div className="h-4 bg-zinc-800 rounded w-1/4 mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-3 bg-zinc-800 rounded w-full"></div>
                    <div className="h-3 bg-zinc-800 rounded w-5/6"></div>
                    <div className="h-3 bg-zinc-800 rounded w-4/6"></div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl border border-zinc-800/50 bg-zinc-900/30 h-40"></div>
                  <div className="p-6 rounded-2xl border border-zinc-800/50 bg-zinc-900/30 h-40"></div>
                </div>
                <div className="p-6 rounded-2xl border border-blue-500/20 bg-blue-500/5 h-24"></div>
              </div>
            )}

            {/* Insight Card */}
            {currentInsight && !loading && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Summary Section */}
                <div className="p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 backdrop-blur-sm shadow-xl">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-3 flex items-center gap-2">
                    <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /></svg>
                    Executive Summary
                  </h3>
                  <p className="text-zinc-300 leading-relaxed text-sm">{currentInsight.summary}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Key Findings */}
                  <div className="p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 backdrop-blur-sm shadow-xl">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-4 flex items-center gap-2">
                      <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      Key Findings
                    </h3>
                    <ul className="space-y-3">
                      {currentInsight.keyFindings.map((finding, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300">
                          <span className="shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-blue-500/10 text-blue-400 text-xs mt-0.5">{idx + 1}</span>
                          <span className="leading-relaxed">{finding}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Risks */}
                  <div className="p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 backdrop-blur-sm shadow-xl">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-4 flex items-center gap-2">
                      <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                      Identified Risks
                    </h3>
                    <ul className="space-y-3">
                      {currentInsight.risks.map((risk, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-zinc-300">
                          <span className="shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-orange-500/10 text-orange-400 text-xs mt-0.5">!</span>
                          <span className="leading-relaxed">{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Recommendation */}
                <div className="p-6 rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/10 to-transparent shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 mb-3 relative z-10 flex items-center gap-2">
                    <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    Recommendation
                  </h3>
                  <p className="text-blue-100/90 leading-relaxed text-sm font-medium relative z-10">
                    {currentInsight.recommendation}
                  </p>
                </div>
              </div>
            )}

            {!currentInsight && !loading && (
              <div className="h-[60vh] flex flex-col items-center justify-center text-zinc-600 space-y-4">
                <svg className="w-16 h-16 opacity-50" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                <p>Select a category and click "Generate Insights" to begin.</p>
              </div>
            )}
            
            {/* History Panel */}
            {history.length > 0 && (
              <div className="mt-16 border-t border-zinc-800/50 pt-8 pb-12">
                <h3 className="text-sm font-medium text-zinc-400 mb-4 px-2">History</h3>
                <div className="space-y-2">
                  {history.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => loadFromHistory(item)}
                      className="w-full text-left p-4 rounded-xl border border-zinc-800/30 hover:border-zinc-700 hover:bg-zinc-900/50 transition-all flex items-center justify-between group"
                    >
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">{item.category}</span>
                        <span className="text-xs text-zinc-500 mt-1">{item.timestamp.toLocaleTimeString()}</span>
                      </div>
                      <svg className="w-4 h-4 text-zinc-600 group-hover:text-blue-400 transition-colors opacity-0 group-hover:opacity-100" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
