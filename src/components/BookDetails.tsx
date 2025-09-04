import React, { useState } from "react";
import { Star, Quote, BarChart2 } from "lucide-react";

export default function BookDetails() {
  const [tab, setTab] = useState<"reviews" | "quotes" | "stats">("reviews");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero */}
      <section className="flex gap-8 bg-white shadow p-8">
        <div className="w-48 h-72 bg-gray-200 rounded-lg"></div>
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold">Book Title</h1>
            <p className="text-lg text-gray-600">by Author Name</p>
          </div>
          <div className="flex items-center gap-2 mt-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={24} className="text-yellow-400 fill-yellow-400" />
            ))}
            <span className="ml-2 text-gray-600">Your Rating</span>
          </div>
          <p className="mt-4 text-sm text-gray-600">Finished: Jan 2025</p>
        </div>
      </section>

      {/* Tabs */}
      <section className="px-6 py-6">
        <div className="flex gap-6 border-b pb-2 mb-6">
          <button
            onClick={() => setTab("reviews")}
            className={`${
              tab === "reviews" ? "border-b-2 border-indigo-500 font-bold" : ""
            }`}
          >
            Reviews
          </button>
          <button
            onClick={() => setTab("quotes")}
            className={`${
              tab === "quotes" ? "border-b-2 border-indigo-500 font-bold" : ""
            }`}
          >
            Quotes
          </button>
          <button
            onClick={() => setTab("stats")}
            className={`${
              tab === "stats" ? "border-b-2 border-indigo-500 font-bold" : ""
            }`}
          >
            Stats
          </button>
        </div>

        {/* Tab Content */}
        {tab === "reviews" && (
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-semibold">Your Review</h3>
              <p className="mt-2 text-gray-700">
                Loved the pacing and character depth, especially the protagonist’s growth.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-semibold">Community Reviews</h3>
              <p className="mt-2 text-gray-700 italic">
                “This book captured me from page one…” — Other User
              </p>
            </div>
          </div>
        )}

        {tab === "quotes" && (
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow italic">
              “We accept the love we think we deserve.”  
              <p className="mt-3 text-sm text-gray-600">— The Perks of Being a Wallflower</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow italic">
              “A mind needs books as a sword needs a whetstone.”  
              <p className="mt-3 text-sm text-gray-600">— George R.R. Martin</p>
            </div>
          </div>
        )}

        {tab === "stats" && (
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold">Your Stats</h3>
            <ul className="mt-3 space-y-2">
              <li>📅 Started: Dec 2024</li>
              <li>✅ Finished: Jan 2025</li>
              <li>⏳ Time Taken: 3 weeks</li>
              <li>⭐ Avg Rating (All Users): 4.2</li>
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
