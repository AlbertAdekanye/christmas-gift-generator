
"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import SubmissionCard from "./SubmissionCard";

export default function SubmissionFeed({ refreshKey = 0 }) {
  const [submissions, setSubmissions] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSubmissions = useCallback(async () => {
    setLoading(true);
    setError("");

    let query = supabase
      .from("submissions")
      .select("id, type, content, created_at")
      .order("created_at", { ascending: false });

    if (filter !== "all") {
      query = query.eq("type", filter);
    }

    const { data, error: fetchError } = await query;

    if (fetchError) {
      console.error(fetchError);
      setError("Unable to load messages. Please try again.");
      setSubmissions([]);
    } else {
      setSubmissions(data || []);
    }

    setLoading(false);
  }, [filter]);

  useEffect(() => {
    fetchSubmissions();
  }, [fetchSubmissions, refreshKey]);

  const filters = [
    { value: "all", label: "Everything", emoji: "🎄" },
    { value: "wish", label: "Wishes", emoji: "🎁" },
    { value: "confession", label: "Confessions", emoji: "🤫" },
  ];

  return (
    <section className="w-full">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-red-600">
            The Christmas community
          </p>

          <h2 className="mt-1 text-2xl font-bold text-[#8f2525] sm:text-3xl">
            The Santa Wall
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Little wishes, big secrets and plenty of Christmas laughter.
          </p>
        </div>

        <button
          onClick={fetchSubmissions}
          className="self-start rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 sm:self-auto"
        >
          ↻ Refresh
        </button>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item.value}
            onClick={() => setFilter(item.value)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              filter === item.value
                ? "bg-[#a52b2b] text-white shadow-md"
                : "border border-gray-200 bg-white text-gray-600 hover:border-red-200"
            }`}
          >
            {item.emoji} {item.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="rounded-2xl border border-gray-100 bg-white py-16 text-center">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-red-100 border-t-red-600" />
          <p className="text-sm text-gray-500">
            Listening to the North Pole...
          </p>
        </div>
      ) : error ? (
        <div className="rounded-2xl bg-red-50 p-8 text-center text-sm text-red-700">
          {error}
        </div>
      ) : submissions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-red-200 bg-white py-16 text-center">
          <span className="text-5xl">📬</span>
          <h3 className="mt-4 text-lg font-bold text-gray-800">
            No messages yet!
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            Be the first to leave something for Santa.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {submissions.map((submission) => (
            <SubmissionCard
              key={submission.id}
              submission={submission}
            />
          ))}
        </div>
      )}
    </section>
  );
}
