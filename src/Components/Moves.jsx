function Moves({ history, jumpTo }) {
  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = `Go to move # ${move}`;
    } else {
      description = `Go to game start`;
    }
    return (
      <li className="my-1" key={move}>
        <button
          className="w-full px-2 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300 active:scale-95 transition"
          onClick={() => jumpTo(move)}
        >
          {description}
        </button>
      </li>
    );
  });
  return <ol className="list-decimal ml-6">{moves}</ol>;
}

export default Moves;
