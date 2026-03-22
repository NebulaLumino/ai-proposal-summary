"use client";

import { useState } from "react";

const THEME = {
  bg: "bg-gradient-to-br from-emerald-950 via-slate-900 to-black",
  card: "bg-slate-900/80 border border-emerald-500/30",
  accent: "text-emerald-400",
  accentBg: "bg-emerald-500 hover:bg-emerald-400",
  input: "bg-slate-800/80 border-slate-700 text-white placeholder-slate-500 focus:border-emerald-500 focus:ring-emerald-500/30",
  label: "text-slate-300",
};

export default function ProposalSummaryPage() {
  const [form, setForm] = useState({ clientName: "", product: "", dealValue: "", painPoints: "", competitor: "", timeline: "" });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen ${THEME.bg} text-white p-6`}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-5xl">📑</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">
              AI Proposal Summary Generator
            </h1>
          </div>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Generate a polished, executive-level business proposal summary in seconds — problem statements, solution overviews, ROI analysis, pricing tables, and next steps.
          </p>
        </div>

        <div className={`${THEME.card} rounded-2xl p-8 mb-8 shadow-2xl shadow-emerald-900/20`}>
          <h2 className={`text-lg font-semibold ${THEME.accent} mb-6 flex items-center gap-2`}>
            <span>✍️</span> Describe Your Proposal
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Client / Prospect Name</label>
                <input name="clientName" value={form.clientName} onChange={handleChange} placeholder="e.g. Acme Corporation" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Product / Service</label>
                <input name="product" value={form.product} onChange={handleChange} placeholder="e.g. AI-powered analytics platform" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Estimated Deal Value</label>
                <input name="dealValue" value={form.dealValue} onChange={handleChange} placeholder="e.g. $50,000 - $100,000 ARR" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Competitor / Alternative</label>
                <input name="competitor" value={form.competitor} onChange={handleChange} placeholder="e.g. Manual spreadsheet process" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`} />
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Expected Close Timeline</label>
                <select name="timeline" value={form.timeline} onChange={handleChange} className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`}>
                  <option value="">Select timeline...</option>
                  <option value="2-4 weeks">2-4 weeks</option>
                  <option value="30-60 days">30-60 days</option>
                  <option value="60-90 days">60-90 days</option>
                  <option value="90+ days">90+ days</option>
                </select>
              </div>
              <div>
                <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Deal Stage</label>
                <select name="timeline" className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all`}>
                  <option value="">Select stage...</option>
                  <option value="Proposal sent">Proposal sent</option>
                  <option value="Under evaluation">Under evaluation</option>
                  <option value="Final negotiation">Final negotiation</option>
                  <option value="Verbal commitment">Verbal commitment</option>
                </select>
              </div>
            </div>
            <div>
              <label className={`block text-sm font-medium ${THEME.label} mb-2`}>Client's Key Pain Points</label>
              <textarea
                name="painPoints"
                value={form.painPoints}
                onChange={handleChange}
                rows={3}
                placeholder="e.g. Manual reporting taking 20+ hours/month, siloed data across 5 systems, lack of real-time visibility into operations..."
                className={`w-full px-4 py-3 rounded-xl border ${THEME.input} focus:outline-none focus:ring-2 transition-all resize-none`}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 ${
                loading ? "bg-slate-700 text-slate-400 cursor-not-allowed" : `${THEME.accentBg} text-slate-900 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-400/50`
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Writing your proposal...
                </span>
              ) : (
                "⚡ Generate Proposal Summary"
              )}
            </button>
          </form>
          {error && (
            <div className="mt-4 p-4 bg-red-900/30 border border-red-700/50 rounded-xl text-red-300 text-sm">
              <strong>Error:</strong> {error}
            </div>
          )}
        </div>

        {result && (
          <div className={`${THEME.card} rounded-2xl p-8 shadow-2xl shadow-emerald-900/20`}>
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-lg font-semibold ${THEME.accent} flex items-center gap-2`}>
                <span>📄</span> Generated Proposal Summary
              </h2>
              <button onClick={() => navigator.clipboard.writeText(result)} className="text-sm text-slate-400 hover:text-emerald-400 transition-colors px-3 py-1.5 rounded-lg border border-slate-700 hover:border-emerald-500/50">
                📋 Copy
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-slate-300 leading-relaxed text-sm">{result}</pre>
          </div>
        )}

        <div className="text-center mt-8 text-slate-600 text-sm">
          Powered by DeepSeek · Built with OpenAI SDK + Next.js
        </div>
      </div>
    </div>
  );
}
