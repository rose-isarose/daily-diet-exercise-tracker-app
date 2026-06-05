"use client";

import { useState } from "react";

const today = () => new Date().toISOString().split("T")[0];

export default function Home() {
  const [form, setForm] = useState({
    date: today(),
    meals: "",
    calories: "",
    exercise: "",
    exerciseMinutes: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const set = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Submission failed");
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-brand-100 p-10 max-w-md w-full text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-2xl font-semibold text-brand-700 mb-2">Logged!</h2>
          <p className="text-gray-500 mb-6">Thank you! Your daily log has been recorded.</p>
          <button
            onClick={() => { setSuccess(false); setForm({ date: today(), meals: "", calories: "", exercise: "", exerciseMinutes: "", notes: "" }); }}
            className="bg-brand-600 hover:bg-brand-700 text-white font-medium px-6 py-2 rounded-lg transition-colors"
          >
            Log another day
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-10 px-4">
      <div className="max-w-xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-brand-700">Daily Tracker</h1>
          <p className="text-gray-500 mt-1">Log your daily meals and exercise activities</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date <span className="text-red-400">*</span></label>
            <input
              type="date"
              required
              value={form.date}
              onChange={set("date")}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          {/* Meals */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Meals <span className="text-gray-400 font-normal">— describe what you ate today</span>
              <span className="text-red-400 ml-1">*</span>
            </label>
            <textarea
              required
              rows={4}
              value={form.meals}
              onChange={set("meals")}
              placeholder="Breakfast: ..."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
            />
          </div>

          {/* Calories */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Total Calories</label>
            <input
              type="number"
              min={0}
              value={form.calories}
              onChange={set("calories")}
              placeholder="2000"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          {/* Exercise */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Exercise Activities</label>
            <textarea
              rows={3}
              value={form.exercise}
              onChange={set("exercise")}
              placeholder="Running 30 min, Gym 1 hour, etc."
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
            />
          </div>

          {/* Exercise minutes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Total Exercise Minutes</label>
            <input
              type="number"
              min={0}
              value={form.exerciseMinutes}
              onChange={set("exerciseMinutes")}
              placeholder="60"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
            <textarea
              rows={3}
              value={form.notes}
              onChange={set("notes")}
              placeholder="How did you feel today?"
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none"
            />
          </div>

          {error && (
            <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition-colors"
          >
            {loading ? "Submitting…" : "Submit Daily Log"}
          </button>
        </form>
      </div>
    </main>
  );
}
