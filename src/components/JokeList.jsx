import React, { useEffect, useState } from "react";
import { fetchJokes } from "../services/api";
import JokeCard from "./JokeCard";

const JokeList = () => {
  const [jokes, setJokes] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadJokes = async () => {
    setLoading(true);
    const data = await fetchJokes();
    setJokes(data);
    setLoading(false);
  };

  useEffect(() => {
    loadJokes();
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-black via-gray-900 to-gray-800 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-white text-2xl font-bold">Jokes</h1>
        <button
          onClick={loadJokes}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg"
        >
          Refresh
        </button>
      </div>

      {/* Loading */}
      {loading ? (
        <div className="text-gray-400">Loading...</div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {jokes.map((joke) => (
            <JokeCard key={joke.id} joke={joke} />
          ))}
        </div>
      )}
    </div>
  );
};

export default JokeList;
