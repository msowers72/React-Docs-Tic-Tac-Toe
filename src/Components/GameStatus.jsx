function GameStatus({ calculateWinner, squares, xIsNext }) {
  const winner = calculateWinner(squares);
  console.log(winner)
  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else {
    status = `Next Player: ${xIsNext ? 'X' : 'O'}`;
  }

  return <h1 className="text-3xl font-bold mb-4">{status}</h1>;
}

export default GameStatus;
