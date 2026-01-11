'use client';

import { useState } from 'react';

type Token = {
  id: number;
  content: string[];
  flipped: boolean;
  playerColor?: string;
};

type Player = {
  id: number;
  name: string;
  color: string;
};

const COLORS = [
  { name: 'Red', value: 'bg-red-500' },
  { name: 'Green', value: 'bg-green-500' },
  { name: 'Purple', value: 'bg-purple-500' },
  { name: 'Blue', value: 'bg-blue-500' },
  { name: 'Light Wooden', value: 'bg-amber-300' },
];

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

  const [playerCount, setPlayerCount] = useState<number>(2);
  const [players, setPlayers] = useState<Player[]>([
    { id: 1, name: 'Player 1', color: 'bg-red-500' },
    { id: 2, name: 'Player 2', color: 'bg-green-500' },
  ]);
  const [playerOrder, setPlayerOrder] = useState<number[]>([1, 2]);
  const [startPlayer, setStartPlayer] = useState<number>(1);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState<number>(0);

  const handlePlayerCountChange = (count: number) => {
    setPlayerCount(count);
    const newPlayers: Player[] = [];
    for (let i = 0; i < count; i++) {
      newPlayers.push({
        id: i + 1,
        name: `Player ${i + 1}`,
        color: COLORS[i % COLORS.length].value,
      });
    }
    setPlayers(newPlayers);
    setPlayerOrder(newPlayers.map((p) => p.id));
    setStartPlayer(1);
    setCurrentPlayerIndex(0);
  };

  const handleColorChange = (playerId: number, color: string) => {
    setPlayers(
      players.map((player) =>
        player.id === playerId ? { ...player, color } : player
      )
    );
  };

  const handleOrderChange = (playerId: number, newPosition: number) => {
    const newOrder = [...playerOrder];
    const currentIndex = newOrder.indexOf(playerId);
    newOrder.splice(currentIndex, 1);
    newOrder.splice(newPosition - 1, 0, playerId);
    setPlayerOrder(newOrder);
  };

  const handleStartPlayerChange = (playerId: number) => {
    setStartPlayer(playerId);
    const startIndex = playerOrder.indexOf(playerId);
    setCurrentPlayerIndex(startIndex);
  };

  const openNextToken = () => {
    const nextTokenIndex = tokens.findIndex((token) => !token.flipped);
    if (nextTokenIndex !== -1) {
      setTokens(
        tokens.map((token) =>
          token.id === tokens[nextTokenIndex].id ? { ...token, flipped: true } : token
        )
      );
    }
  };

  const getCurrentPlayer = () => {
    // Find the most recently flipped token (last flipped token)
    let lastFlippedIndex = -1;
    for (let i = tokens.length - 1; i >= 0; i--) {
      if (tokens[i].flipped) {
        lastFlippedIndex = i;
        break;
      }
    }

    // If no token is flipped yet, show the start player
    if (lastFlippedIndex === -1) {
      return players.find((p) => p.id === startPlayer);
    }

    // Get the player who flipped that token
    const playerIndex = lastFlippedIndex % playerOrder.length;
    const playerId = playerOrder[playerIndex];
    return players.find((p) => p.id === playerId);
  };

  const resetAllTokens = () => {
    setTokens(tokens.map((token) => ({ ...token, flipped: false })));
    const startIndex = playerOrder.indexOf(startPlayer);
    setCurrentPlayerIndex(startIndex);
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="w-full mx-auto">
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

        {/* Current Player Indicator */}
        <div className="text-center mb-8">
          <p className="text-lg font-semibold text-gray-700">
            Current Turn:{' '}
            <span
              className={`inline-block px-4 py-2 rounded-lg text-white ${
                getCurrentPlayer()?.color || 'bg-gray-400'
              }`}
            >
              {getCurrentPlayer()?.name || 'No Player'}
            </span>
          </p>
        </div>

        {/* Tokens Grid */}
        <div className="flex gap-4 justify-center items-center overflow-x-auto mb-12">
          {tokens.map((token, index) => {
            // Match token to player by order: token 1 -> player in position 1, token 2 -> player in position 2, etc.
            const playerIndex = index % playerOrder.length;
            const playerId = playerOrder[playerIndex];
            const tokenPlayer = players.find((p) => p.id === playerId);
            const displayColor = tokenPlayer?.color || 'bg-gradient-to-br from-blue-400 to-blue-600';

            return (
              <div
                key={token.id}
                className="relative w-32 h-32 perspective-1000 flex-shrink-0"
              >
                <div
                  className={`absolute w-full h-full transition-transform duration-500 transform-style-3d ${
                    token.flipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Face Down */}
                  <div
                    className={`absolute w-full h-full rounded-full shadow-xl flex items-center justify-center backface-hidden ${
                      token.flipped ? 'invisible' : ''
                    } ${displayColor}`}
                  >
                    <span className="text-white text-2xl font-bold">
                      {token.id}
                    </span>
                  </div>

                  {/* Face Up */}
                  <div
                    className={`absolute w-full h-full rounded-full shadow-xl flex items-center justify-center backface-hidden rotate-y-180 ${
                      !token.flipped ? 'invisible' : ''
                    } ${displayColor}`}
                  >
                    <div className="flex flex-wrap gap-2 items-center justify-center px-3">
                      {token.content.map((item, idx) => (
                        <span key={idx} className="text-3xl">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Player Setup */}
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Player Setup
          </h2>

          {/* Player Count */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Number of Players
            </label>
            <select
              value={playerCount}
              onChange={(e) => handlePlayerCountChange(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {[2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num} Players
                </option>
              ))}
            </select>
          </div>

          {/* Start Player */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Start Player
            </label>
            <select
              value={startPlayer}
              onChange={(e) => handleStartPlayerChange(Number(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {players.map((player) => (
                <option key={player.id} value={player.id}>
                  {player.name}
                </option>
              ))}
            </select>
          </div>

          {/* Player Configuration */}
          <div className="space-y-4">
            {players.map((player) => (
              <div
                key={player.id}
                className="border border-gray-200 rounded-lg p-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Player Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      value={player.name}
                      onChange={(e) =>
                        setPlayers(
                          players.map((p) =>
                            p.id === player.id
                              ? { ...p, name: e.target.value }
                              : p
                          )
                        )
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* Player Color */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Color
                    </label>
                    <select
                      value={player.color}
                      onChange={(e) =>
                        handleColorChange(player.id, e.target.value)
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {COLORS.map((color) => (
                        <option key={color.value} value={color.value}>
                          {color.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Player Order */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Turn Order
                    </label>
                    <select
                      value={playerOrder.indexOf(player.id) + 1}
                      onChange={(e) =>
                        handleOrderChange(player.id, Number(e.target.value))
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      {players.map((_, idx) => (
                        <option key={idx + 1} value={idx + 1}>
                          {idx + 1}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Color Preview */}
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-sm text-gray-600">Color Preview:</span>
                  <div className={`w-8 h-8 rounded-full ${player.color}`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
