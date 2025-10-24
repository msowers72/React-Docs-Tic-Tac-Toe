import { useState } from 'react';

import Board from './Components/Board';
import Moves from './Components/Moves';

function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  console.log(history);

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  return (
    <div className="h-screen bg-gray-100 flex items-center justify-center">
      <div className="flex flex-row gap-12 items-start">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-bold mb-2">Game History</h2>
          <Moves history={history} jumpTo={jumpTo} />
        </div>
      </div>
    </div>
  );
}

export default Game;
