'use client';

import { useState } from 'react';

type Token = {
  id: number;
  content: string[];
  flipped: boolean;
};

export default function Home() {
  const [tokens, setTokens] = useState<Token[]>([
    { id: 1, content: ['🐟', '🟫'], flipped: false },
    { id: 2, content: ['🪙', '⚙️'], flipped: false },
    { id: 3, content: ['🐟', '🪵', '💰'], flipped: false },
    { id: 4, content: ['🌾', '🐟'], flipped: false },
    { id: 5, content: ['🟫', '🪵'], flipped: false },
    { id: 6, content: ['🪵', '🐄'], flipped: false },
    { id: 7, content: ['🪵', '🪙'], flipped: false },
  ]);

  const openNextToken = () => {
    const nextToken = tokens.find((token) => !token.flipped);
    if (nextToken) {
      setTokens(
        tokens.map((token) =>
          token.id === nextToken.id ? { ...token, flipped: true } : token
        )
      );
    }
  };

  const resetAllTokens = () => {
    setTokens(tokens.map((token) => ({ ...token, flipped: false })));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Token Game
        </h1>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={openNextToken}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105"
          >
            Open Next Token
          </button>
          <button
            onClick={resetAllTokens}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105"
          >
            Reset All Tokens
          </button>
        </div>

        {/* Tokens Grid */}
        <div className="flex gap-4 justify-center items-center flex-wrap">
          {tokens.map((token) => (
            <div
              key={token.id}
              className="relative w-32 h-32 perspective-1000"
            >
              <div
                className={`absolute w-full h-full transition-transform duration-500 transform-style-3d ${
                  token.flipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Face Down */}
                <div
                  className={`absolute w-full h-full rounded-full bg-gradient-to-br from-blue-400 to-blue-600 shadow-xl flex items-center justify-center backface-hidden ${
                    token.flipped ? 'invisible' : ''
                  }`}
                >
                  <span className="text-white text-2xl font-bold">
                    {token.id}
                  </span>
                </div>

                {/* Face Up */}
                <div
                  className={`absolute w-full h-full rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 shadow-xl flex items-center justify-center backface-hidden rotate-y-180 ${
                    !token.flipped ? 'invisible' : ''
                  }`}
                >
                  <div className="flex flex-wrap gap-2 items-center justify-center px-3">
                    {token.content.map((item, idx) => (
                      <span
                        key={idx}
                        className="text-3xl"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
