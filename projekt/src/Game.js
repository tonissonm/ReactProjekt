import { useState } from "react";
import Board from "./Board";
const Game = () => {
  const [started, setStarted] = useState(false);
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);

  const currentSquares = history[currentMove];
  const isXNext = currentMove % 2 === 0;

  const handlePlay = (nextSquares) => {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  };

  const jumpTo = (move) => {
    setCurrentMove(move);
  };

  const moves = history.slice(1).map((squares, move) => {
    const description = "Go to move #" + (move + 1);
    return (
      <li key={move + 1}>
        <button onClick={() => jumpTo(move + 1)}>{description}</button>
      </li>
    );
  });
  console.log(moves);
  console.log(history);
  return (
    <div className="game">
      <div className="game-board">
        <Board squares={currentSquares} isXNext={isXNext} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>
          <li>
            <button onClick={() => jumpTo(0)}>Go to game start</button>
          </li>
          {moves}
        </ol>
      </div>
    </div>
  );
};

export default Game;