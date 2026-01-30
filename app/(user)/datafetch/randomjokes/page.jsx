"use client";
import Loading from "./loading";
import { useEffect, useState } from "react";

const RandomJokes = () => {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPunchline, setShowPunchline] = useState(false);

  const fetchJoke = async () => {
    setLoading(true);
    setShowPunchline(false);

    const res = await fetch(
      "https://official-joke-api.appspot.com/random_joke"
    );
    const data = await res.json();
    setJoke(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchJoke();
  }, []);

  if (loading) return <Loading />;

  return (
    <main className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-200 via-purple-200 to-pink-200 px-4">
      <section className="relative w-full max-w-md">

        {/* Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 rounded-3xl blur opacity-30" />

        {/* Card */}
        <div className="relative bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl shadow-2xl p-8 space-y-6 transition-all duration-300 hover:shadow-indigo-300/40">

          {/* Header */}
          <h1 className="text-3xl font-extrabold text-center bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
            😂 Random Joke
          </h1>

          {/* Setup */}
          <p className="text-center text-gray-800 text-lg leading-relaxed">
            {joke.setup}
          </p>

          {/* Punchline */}
          {showPunchline && (
            <div className="relative overflow-hidden rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 animate-fadeIn">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-100 to-pink-100 opacity-40" />
              <p className="relative text-center font-semibold text-indigo-700">
                {joke.punchline}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-center gap-4 pt-2">
            {!showPunchline ? (
              <button
                onClick={() => setShowPunchline(true)}
                className="group relative px-6 py-2 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-medium shadow-md transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                <span className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition" />
                Reveal
              </button>
            ) : (
              <button
                onClick={() => setShowPunchline(false)}
                className="px-6 py-2 rounded-full bg-gray-100 text-gray-700 font-medium shadow hover:bg-gray-200 hover:scale-105 transition"
              >
                Hide
              </button>
            )}

            <button
              onClick={fetchJoke}
              className="px-6 py-2 rounded-full bg-gradient-to-r from-pink-500 to-pink-600 text-white font-medium shadow-md hover:shadow-lg hover:scale-105 transition"
            >
              Next
            </button>
          </div>

          {/* Footer */}
          <footer className="flex justify-between text-xs text-gray-500 pt-4 border-t border-gray-200">
            <span>🆔 {joke.id}</span>
            <span className="capitalize">#{joke.type}</span>
          </footer>
        </div>
      </section>
    </main>
  );
};

export default RandomJokes;
