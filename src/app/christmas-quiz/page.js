
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Crown,
  Gift,
  Medal,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Trophy,
  Users,
  XCircle,
} from "lucide-react";

const QUESTIONS = [
  {
    category: "Christmas Movies",
    question: "What is the name of the boy left home alone in the movie Home Alone?",
    options: ["Charlie", "Kevin", "Harry", "Max"],
    answer: "Kevin",
  },
  {
    category: "Christmas Music",
    question: "Who sang the hit Christmas song 'All I Want for Christmas Is You'?",
    options: ["Adele", "Whitney Houston", "Mariah Carey", "Celine Dion"],
    answer: "Mariah Carey",
  },
  {
    category: "Christmas Knowledge",
    question: "What colour is Rudolph the Red-Nosed Reindeer's nose?",
    options: ["Blue", "Green", "Red", "Gold"],
    answer: "Red",
  },
  {
    category: "Christmas Movies",
    question: "What is the name of the green character who tries to steal Christmas?",
    options: ["Shrek", "The Grinch", "Hulk", "Gollum"],
    answer: "The Grinch",
  },
  {
    category: "Christmas Music",
    question: "Which group released the song 'Last Christmas'?",
    options: ["ABBA", "Wham!", "Queen", "The Beatles"],
    answer: "Wham!",
  },
  {
    category: "Christmas Knowledge",
    question: "Which type of tree is commonly used as a Christmas tree?",
    options: ["Palm tree", "Coconut tree", "Evergreen tree", "Mango tree"],
    answer: "Evergreen tree",
  },
  {
    category: "Christmas Movies",
    question: "In The Polar Express, where is the train heading?",
    options: ["London", "The North Pole", "New York", "Paris"],
    answer: "The North Pole",
  },
  {
    category: "Christmas Music",
    question: "Which instrument is traditionally associated with the song 'Jingle Bells'?",
    options: ["Sleigh bells", "Piano", "Guitar", "Flute"],
    answer: "Sleigh bells",
  },
  {
    category: "Christmas Knowledge",
    question: "On which date is Christmas Day celebrated in many countries?",
    options: ["December 1", "December 24", "December 25", "December 31"],
    answer: "December 25",
  },
  {
    category: "Christmas Knowledge",
    question: "What sweet treat is traditionally shaped like a walking stick at Christmas?",
    options: ["Chocolate bar", "Candy cane", "Lollipop", "Doughnut"],
    answer: "Candy cane",
  },
];

const QUESTION_TIME = 15;
const POINTS_PER_ANSWER = 10;
const LEADERBOARD_KEY = "merrymade-christmas-leaderboard";

export default function ChristmasQuizPage() {
  const [players, setPlayers] = useState(["", ""]);
  const [phase, setPhase] = useState("setup");

  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  const [scores, setScores] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [leaderboardSaved, setLeaderboardSaved] = useState(false);

  const leaderboardSavedRef = useRef(false);

  const currentQuestion = QUESTIONS[questionIndex];
  const currentPlayer = players[currentPlayerIndex];

  // Load the saved leaderboard.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LEADERBOARD_KEY);

      if (saved) {
        setLeaderboard(JSON.parse(saved));
      }
    } catch {
      setLeaderboard([]);
    }
  }, []);

  // Countdown timer.
  useEffect(() => {
    if (phase !== "quiz" || answered) return;

    if (timeLeft <= 0) {
      setAnswered(true);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((previous) => previous - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [phase, answered, timeLeft]);

  // Move to the next question or player after an answer.
  useEffect(() => {
    if (phase !== "quiz" || !answered) return;

    const timer = setTimeout(() => {
      if (questionIndex < QUESTIONS.length - 1) {
        setQuestionIndex((previous) => previous + 1);
        setTimeLeft(QUESTION_TIME);
        setSelectedAnswer(null);
        setAnswered(false);
        return;
      }

      if (currentPlayerIndex < players.length - 1) {
        setCurrentPlayerIndex((previous) => previous + 1);
        setQuestionIndex(0);
        setTimeLeft(QUESTION_TIME);
        setSelectedAnswer(null);
        setAnswered(false);
        return;
      }

      setPhase("results");
    }, 1400);

    return () => clearTimeout(timer);
  }, [phase, answered, questionIndex, currentPlayerIndex, players.length]);

  // Save completed game scores to the local leaderboard.
  useEffect(() => {
    if (phase !== "results" || leaderboardSavedRef.current) return;

    leaderboardSavedRef.current = true;

    const newEntries = players.map((name, index) => ({
      name,
      score: scores[index] || 0,
      date: new Date().toLocaleDateString(),
      id: `${Date.now()}-${index}`,
    }));

    const updated = [...leaderboard, ...newEntries]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    setLeaderboard(updated);
    setLeaderboardSaved(true);

    try {
      localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updated));
    } catch {
      // The game still works if browser storage is unavailable.
    }
  }, [phase, players, scores, leaderboard]);

  function updatePlayer(index, value) {
    setPlayers((previous) =>
      previous.map((player, i) => (i === index ? value : player))
    );
  }

  function addPlayer() {
    if (players.length >= 8) return;
    setPlayers((previous) => [...previous, ""]);
  }

  function removePlayer(index) {
    if (players.length <= 2) return;
    setPlayers((previous) => previous.filter((_, i) => i !== index));
  }

  function startGame() {
    const cleanedPlayers = players.map((player) => player.trim());

    if (cleanedPlayers.some((player) => !player)) {
      alert("Please enter a name for every player.");
      return;
    }

    const uniqueNames = cleanedPlayers.map((name) => name.toLowerCase());

    if (new Set(uniqueNames).size !== uniqueNames.length) {
      alert("Each player must have a different name.");
      return;
    }

    setPlayers(cleanedPlayers);
    setScores(cleanedPlayers.map(() => 0));
    setCurrentPlayerIndex(0);
    setQuestionIndex(0);
    setTimeLeft(QUESTION_TIME);
    setSelectedAnswer(null);
    setAnswered(false);
    setLeaderboardSaved(false);
    leaderboardSavedRef.current = false;
    setPhase("quiz");
  }

  function chooseAnswer(option) {
    if (answered) return;

    setSelectedAnswer(option);
    setAnswered(true);

    if (option === currentQuestion.answer) {
      setScores((previous) =>
        previous.map((score, index) =>
          index === currentPlayerIndex
            ? score + POINTS_PER_ANSWER
            : score
        )
      );
    }
  }

  function playAgain() {
    setCurrentPlayerIndex(0);
    setQuestionIndex(0);
    setTimeLeft(QUESTION_TIME);
    setSelectedAnswer(null);
    setAnswered(false);
    setScores(players.map(() => 0));
    setLeaderboardSaved(false);
    leaderboardSavedRef.current = false;
    setPhase("setup");
  }

  const sortedResults = players
    .map((name, index) => ({
      name,
      score: scores[index] || 0,
    }))
    .sort((a, b) => b.score - a.score);

  const winner = sortedResults[0];

  return (
    <main className="min-h-screen bg-[#fffaf3] px-4 py-8 text-[#24352b] sm:px-6">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#526456] transition hover:text-[#b83232]"
          >
            <ArrowLeft size={18} />
            Back to MerryMade
          </Link>

          <div className="flex items-center gap-2 font-bold text-[#245b3c]">
            <Gift size={20} />
            MerryMade
          </div>
        </div>

        {/* Page heading */}
        <div className="mb-8 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e8f1e8] px-4 py-2 text-sm font-semibold text-[#245b3c]">
            <Sparkles size={16} />
            Christmas Games
          </div>

          <h1 className="text-4xl font-black tracking-tight text-[#245b3c] sm:text-5xl">
            Christmas Party Quiz
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#68766b] sm:text-base">
            Gather your friends, test your Christmas knowledge, and find out
            who deserves the title of Christmas Champion!
          </p>
        </div>

        {/* Player setup */}
        {phase === "setup" && (
          <section className="rounded-3xl border border-[#eadfd0] bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-2xl bg-[#e8f1e8] p-3 text-[#245b3c]">
                <Users size={24} />
              </div>

              <div>
                <h2 className="text-xl font-bold">Who's playing?</h2>
                <p className="text-sm text-[#7a867d]">
                  Add 2–8 players to start the challenge.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {players.map((player, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f4eee5] text-sm font-bold text-[#8a7052]">
                    {index + 1}
                  </span>

                  <input
                    type="text"
                    value={player}
                    onChange={(event) =>
                      updatePlayer(index, event.target.value)
                    }
                    placeholder={`Player ${index + 1} name`}
                    maxLength={24}
                    className="min-w-0 flex-1 rounded-xl border border-[#e8e1d7] bg-[#fffdf9] px-4 py-3 text-sm outline-none transition placeholder:text-[#b0b5ad] focus:border-[#245b3c] focus:ring-2 focus:ring-[#245b3c]/10"
                  />

                  {players.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removePlayer(index)}
                      className="rounded-xl p-3 text-[#b83232] transition hover:bg-red-50"
                      aria-label={`Remove player ${index + 1}`}
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
              ))}
            </div>

            {players.length < 8 && (
              <button
                type="button"
                onClick={addPlayer}
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-dashed border-[#b9c9ba] px-4 py-3 text-sm font-semibold text-[#245b3c] transition hover:bg-[#f2f7f1]"
              >
                <Plus size={17} />
                Add another player
              </button>
            )}

            <div className="my-7 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-[#f7f2e9] p-3 text-center">
                <p className="text-2xl font-black text-[#b83232]">10</p>
                <p className="mt-1 text-xs text-[#7a766d]">Questions</p>
              </div>

              <div className="rounded-2xl bg-[#f7f2e9] p-3 text-center">
                <p className="text-2xl font-black text-[#b83232]">15s</p>
                <p className="mt-1 text-xs text-[#7a766d]">Per question</p>
              </div>

              <div className="rounded-2xl bg-[#f7f2e9] p-3 text-center">
                <p className="text-2xl font-black text-[#b83232]">10</p>
                <p className="mt-1 text-xs text-[#7a766d]">Points each</p>
              </div>
            </div>

            <button
              type="button"
              onClick={startGame}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#245b3c] px-6 py-4 font-bold text-white transition hover:bg-[#19472d]"
            >
              Start Christmas Quiz
              <ArrowRight size={19} />
            </button>
          </section>
        )}

        {/* Quiz gameplay */}
        {phase === "quiz" && currentQuestion && (
          <section className="rounded-3xl border border-[#eadfd0] bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div className="rounded-full bg-[#e8f1e8] px-4 py-2 text-sm font-bold text-[#245b3c]">
                <Users size={15} className="mr-2 inline" />
                {currentPlayer}'s turn
              </div>

              <div
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${
                  timeLeft <= 5
                    ? "bg-red-100 text-red-700"
                    : "bg-[#fff1dc] text-[#94601e]"
                }`}
              >
                <Clock size={16} />
                {timeLeft}s
              </div>
            </div>

            {/* Player progress */}
            <div className="mb-6">
              <div className="mb-2 flex justify-between text-xs font-semibold text-[#879087]">
                <span>
                  Player {currentPlayerIndex + 1} of {players.length}
                </span>
                <span>
                  Question {questionIndex + 1} of {QUESTIONS.length}
                </span>
              </div>

              <div className="h-2 overflow-hidden rounded-full bg-[#edf0e9]">
                <div
                  className="h-full rounded-full bg-[#245b3c] transition-all duration-300"
                  style={{
                    width: `${((questionIndex + 1) / QUESTIONS.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            <div className="mb-5">
              <span className="inline-block rounded-full bg-[#f8eee8] px-3 py-1 text-xs font-bold text-[#b83232]">
                {currentQuestion.category}
              </span>

              <h2 className="mt-4 text-2xl font-black leading-snug text-[#24352b] sm:text-3xl">
                {currentQuestion.question}
              </h2>
            </div>

            <div className="grid gap-3">
              {currentQuestion.options.map((option, index) => {
                const isCorrect = option === currentQuestion.answer;
                const isSelected = option === selectedAnswer;

                let optionStyle =
                  "border-[#e8e1d7] bg-[#fffdf9] hover:border-[#245b3c] hover:bg-[#f3f7f2]";

                if (answered && isCorrect) {
                  optionStyle =
                    "border-green-500 bg-green-50 text-green-800";
                } else if (answered && isSelected && !isCorrect) {
                  optionStyle = "border-red-400 bg-red-50 text-red-700";
                }

                return (
                  <button
                    key={option}
                    type="button"
                    disabled={answered}
                    onClick={() => chooseAnswer(option)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm font-semibold transition disabled:cursor-default ${optionStyle}`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-black/5 text-xs font-bold">
                      {String.fromCharCode(65 + index)}
                    </span>

                    <span className="flex-1">{option}</span>

                    {answered && isCorrect && (
                      <CheckCircle2 size={20} className="text-green-600" />
                    )}

                    {answered && isSelected && !isCorrect && (
                      <XCircle size={20} className="text-red-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className="mt-5 rounded-xl bg-[#f2f7f1] p-4 text-sm font-semibold text-[#245b3c]">
                {selectedAnswer === currentQuestion.answer ? (
                  <span>
                    <CheckCircle2 size={17} className="mr-2 inline" />
                    Correct! You earned {POINTS_PER_ANSWER} points.
                  </span>
                ) : selectedAnswer === null ? (
                  <span>
                    Time's up! The correct answer is {currentQuestion.answer}.
                  </span>
                ) : (
                  <span>
                    Not quite! The correct answer is {currentQuestion.answer}.
                  </span>
                )}
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-[#f0ebe3] pt-5">
              <p className="text-sm text-[#7a867d]">
                Current score:{" "}
                <strong className="text-[#245b3c]">
                  {scores[currentPlayerIndex] || 0} points
                </strong>
              </p>

              <p className="text-xs text-[#9aa39a]">
                {answered ? "Moving on..." : "Choose your answer"}
              </p>
            </div>
          </section>
        )}

        {/* Final results */}
        {phase === "results" && (
          <section className="rounded-3xl border border-[#eadfd0] bg-white p-5 text-center shadow-sm sm:p-8">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#fff1dc] text-[#b83232]">
              <Trophy size={40} />
            </div>

            <p className="text-sm font-bold uppercase tracking-widest text-[#b83232]">
              Christmas Quiz Champion
            </p>

            <h2 className="mt-2 text-3xl font-black text-[#245b3c] sm:text-4xl">
              {winner?.name || "Well played!"}
            </h2>

            <p className="mt-2 text-[#7a867d]">
              {winner?.score === sortedResults[1]?.score
                ? "It's a tie! What a Christmas challenge."
                : "Congratulations! You've earned the Christmas crown."}
            </p>

            <div className="my-8 rounded-2xl bg-[#f7f2e9] p-5">
              <Crown size={30} className="mx-auto text-[#c28b35]" />
              <p className="mt-2 text-4xl font-black text-[#245b3c]">
                {winner?.score || 0}
              </p>
              <p className="text-sm text-[#7a867d]">Winning points</p>
            </div>

            <div className="text-left">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-bold">
                <Medal size={21} className="text-[#c28b35]" />
                Final Leaderboard
              </h3>

              <div className="space-y-3">
                {sortedResults.map((player, index) => (
                  <div
                    key={player.name}
                    className={`flex items-center justify-between rounded-xl p-4 ${
                      index === 0
                        ? "border border-[#e5d4a9] bg-[#fff8e9]"
                        : "bg-[#f8f7f3]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-sm font-black text-[#245b3c]">
                        {index + 1}
                      </span>

                      <span className="font-bold text-[#344638]">
                        {player.name}
                      </span>

                      {index === 0 && (
                        <Crown size={17} className="text-[#c28b35]" />
                      )}
                    </div>

                    <span className="font-black text-[#245b3c]">
                      {player.score} pts
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={playAgain}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-[#245b3c] px-6 py-4 font-bold text-white transition hover:bg-[#19472d]"
            >
              <RotateCcw size={18} />
              Play Again
            </button>
          </section>
        )}

        {/* Saved leaderboard */}
        {phase === "setup" && leaderboard.length > 0 && (
          <section className="mt-8 rounded-3xl border border-[#eadfd0] bg-white p-5 shadow-sm sm:p-7">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#245b3c]">
              <Trophy size={21} className="text-[#c28b35]" />
              Hall of Fame
            </h2>

            <p className="mb-4 text-sm text-[#7a867d]">
              Top scores recorded on this device.
            </p>

            <div className="space-y-2">
              {leaderboard.map((entry, index) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between rounded-xl bg-[#f8f7f3] px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-black text-[#9b8156]">
                      #{index + 1}
                    </span>
                    <span className="text-sm font-semibold text-[#344638]">
                      {entry.name}
                    </span>
                  </div>

                  <span className="text-sm font-black text-[#245b3c]">
                    {entry.score} pts
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        <p className="mt-8 text-center text-xs text-[#9aa39a]">
          Made with love by MerryMade · © 2026
        </p>
      </div>
    </main>
  );
}
