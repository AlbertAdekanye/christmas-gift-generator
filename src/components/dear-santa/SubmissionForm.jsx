
"use client";

import { useState } from "react";
import { Send, Sparkles, LoaderCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function SubmissionForm({ onSubmitted }) {
  const [type, setType] = useState("wish");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const message = content.trim();

    if (message.length < 10) {
      setError("Your message must contain at least 10 characters.");
      return;
    }

    if (message.length > 500) {
      setError("Your message cannot exceed 500 characters.");
      return;
    }

    setLoading(true);

    const { data, error: submitError } = await supabase
      .from("submissions")
      .insert([{ type, content: message }])
      .select()
      .single();

    setLoading(false);

    if (submitError) {
      setError("Something went wrong. Please try again.");
      console.error(submitError);
      return;
    }

    setContent("");
    setSuccess("Your message has been sent to Santa! 🎅");

    if (onSubmitted) {
      onSubmitted(data);
    }
  };

  return (
    <section className="w-full rounded-3xl border border-red-100 bg-white p-6 shadow-xl shadow-red-950/5 sm:p-8">
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
          <Sparkles size={28} />
        </div>

        <h2 className="text-2xl font-bold text-[#8f2525]">
          Dear Santa, Hear Me Out...
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          No names. No judgement. Just Christmas honesty.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <p className="mb-3 text-sm font-semibold text-gray-700">
            What would you like to share?
          </p>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setType("wish")}
              className={`rounded-xl border p-4 text-left transition ${
                type === "wish"
                  ? "border-red-500 bg-red-50 text-red-700"
                  : "border-gray-200 text-gray-600 hover:border-red-200"
              }`}
            >
              <span className="block text-2xl">🎁</span>
              <span className="mt-2 block font-bold">Christmas Wish</span>
              <span className="mt-1 block text-xs opacity-75">
                Tell Santa what you want.
              </span>
            </button>

            <button
              type="button"
              onClick={() => setType("confession")}
              className={`rounded-xl border p-4 text-left transition ${
                type === "confession"
                  ? "border-green-600 bg-green-50 text-green-700"
                  : "border-gray-200 text-gray-600 hover:border-green-200"
              }`}
            >
              <span className="block text-2xl">🤫</span>
              <span className="mt-2 block font-bold">Confession</span>
              <span className="mt-1 block text-xs opacity-75">
                Get something off your chest.
              </span>
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="santa-message"
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            Your anonymous message
          </label>

          <textarea
            id="santa-message"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={
              type === "wish"
                ? "Dear Santa, all I want for Christmas is..."
                : "Okay Santa, I have something to confess..."
            }
            rows={5}
            maxLength={500}
            className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-red-400 focus:bg-white focus:ring-2 focus:ring-red-100"
          />

          <p className="mt-2 text-right text-xs text-gray-400">
            {content.length}/500 characters
          </p>
        </div>

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        {success && (
          <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {success}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#a52b2b] px-6 py-4 font-bold text-white transition hover:bg-[#842020] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              Sending to Santa...
            </>
          ) : (
            <>
              <Send size={18} />
              Send to Santa
            </>
          )}
        </button>

        <p className="text-center text-xs text-gray-400">
          Your name and email are not requested or displayed.
        </p>
      </form>
    </section>
  );
}
