

import calculateWinner from '../utils';
import Square from './Square';
import GameStatus from './GameStatus';

export default function Board( { xIsNext, squares, onPlay}) {
  

  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }

    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
   onPlay(nextSquares)
  }

  return (
    <>
      <div className="flex flex-col items-center gap-4">
        <GameStatus
          calculateWinner={calculateWinner}
          squares={squares}
          xIsNext={xIsNext}
        />

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-3 gap-4">
            <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
            <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
            <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
            <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
            <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
            <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
            <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
          </div>
        </div>
      </div>
    </>
  );
}
