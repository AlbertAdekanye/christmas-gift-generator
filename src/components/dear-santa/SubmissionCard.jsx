
"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { supabase } from "@/lib/supabase";

const VISITOR_KEY = "merrymade-santa-visitor";

export default function SubmissionCard({ submission }) {
  const [visitorId, setVisitorId] = useState(null);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let id = localStorage.getItem(VISITOR_KEY);

    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(VISITOR_KEY, id);
    }

    setVisitorId(id);

    const loadLikes = async () => {
      const { count, error: countError } = await supabase
        .from("likes")
        .select("*", { count: "exact", head: true })
        .eq("submission_id", submission.id);

      if (!countError) {
        setLikes(count || 0);
      }

      const { data, error: likeError } = await supabase
        .from("likes")
        .select("id")
        .eq("submission_id", submission.id)
        .eq("visitor_id", id)
        .maybeSingle();

      if (!likeError && data) {
        setLiked(true);
      }
    };

    loadLikes();
  }, [submission.id]);

  const handleLike = async () => {
    if (!visitorId || liked || loading) return;

    setLoading(true);

    const { error } = await supabase.from("likes").insert([
      {
        submission_id: submission.id,
        visitor_id: visitorId,
      },
    ]);

    if (!error) {
      setLiked(true);
      setLikes((previous) => previous + 1);
    } else if (error.code === "23505") {
      setLiked(true);
    } else {
      console.error("Like error:", error);
    }

    setLoading(false);
  };

  const isWish = submission.type === "wish";

  const formattedDate = new Date(
    submission.created_at
  ).toLocaleDateString("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article
      className={`relative overflow-hidden rounded-2xl border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
        isWish ? "border-red-100" : "border-green-100"
      }`}
    >
      <div
        className={`absolute left-0 top-0 h-1 w-full ${
          isWish ? "bg-red-500" : "bg-green-600"
        }`}
      />

      <div className="flex items-center justify-between gap-3">
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            isWish
              ? "bg-red-50 text-red-700"
              : "bg-green-50 text-green-700"
          }`}
        >
          {isWish ? "🎁 Christmas Wish" : "🤫 Confession"}
        </span>

        <span className="text-xs text-gray-400">
          {formattedDate}
        </span>
      </div>

      <p className="my-6 whitespace-pre-wrap break-words text-base leading-7 text-gray-700">
        "{submission.content}"
      </p>

      <div className="flex items-center justify-between border-t border-gray-100 pt-4">
        <span className="text-xs text-gray-400">
          🎅 Anonymous Santa visitor
        </span>

        <button
          type="button"
          onClick={handleLike}
          disabled={!visitorId || liked || loading}
          aria-label={liked ? "You liked this message" : "Like this message"}
          className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition disabled:cursor-default ${
            liked
              ? "bg-red-50 text-red-600"
              : "bg-gray-50 text-gray-500 hover:bg-red-50 hover:text-red-600"
          }`}
        >
          <Heart
            size={17}
            fill={liked ? "currentColor" : "none"}
          />

          {likes}
        </button>
      </div>
    </article>
  );
}
