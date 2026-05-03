import React from "react";

const JokeCard = ({ joke }) => {
  const hasCategories =
    Array.isArray(joke.categories) && joke.categories.length > 0;

  return (
    <div className="bg-gray-900 text-white rounded-2xl shadow-lg p-5 border border-gray-800 hover:shadow-2xl transition">
      {/* Joke */}
      <p className="text-sm text-gray-300 leading-relaxed">{joke.content}</p>

      {/* Categories */}
      {hasCategories && (
        <div className="flex flex-wrap gap-2 mt-4">
          {joke.categories.map((cat, i) => (
            <span
              key={i}
              className="text-xs bg-indigo-600/20 text-indigo-400 px-2 py-1 rounded-full"
            >
              {cat}
            </span>
          ))}
        </div>
      )}

      {/* ID */}
      <p className="text-xs text-gray-500 mt-3">#{joke.id}</p>
    </div>
  );
};

export default JokeCard;
