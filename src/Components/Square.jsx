function Square({ value, onSquareClick }) {
  return (
    <button
      onClick={onSquareClick}
      className="text-5xl font-bold w-24 h-24 bg-white border border-gray-300 shadow-md hover:bg-gray-200"
    >
      {value}
    </button>
  );
}

export default Square;
