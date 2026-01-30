import React from "react";

const Loading = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600">
      <div className="flex flex-col items-center gap-6">

        {/* Dots */}
        <div className="flex gap-3">
          <span className="w-4 h-4 rounded-full bg-white animate-bounce [animation-delay:-0.3s] shadow-lg" />
          <span className="w-4 h-4 rounded-full bg-white animate-bounce [animation-delay:-0.15s] shadow-lg" />
          <span className="w-4 h-4 rounded-full bg-white animate-bounce shadow-lg" />
        </div>

        {/* Text */}
        <p className="text-white text-lg font-semibold tracking-wide animate-pulse">
          Loading jokes...
        </p>
      </div>
    </div>
  );
};

export default Loading;
