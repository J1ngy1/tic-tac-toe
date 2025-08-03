import "./App.css";
import { useState } from "react";
import Board from "./components/Board";
import { calculateWinner } from "./utils/calculateWinner";

function App() {
  const [cells, setCells] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(cells);
  const isDraw = cells.every(Boolean) && !winner;

  const handleCellClick = (i) => {
    if (cells[i] || winner) return;

    const nextCells = [...cells];
    nextCells[i] = xIsNext ? "X" : "O";

    setCells(nextCells);
    setXIsNext(!xIsNext);
  };

  const handleReset = () => {
    setCells(Array(9).fill(null));
    setXIsNext(true);
  };

  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "Draw!";
  } else {
    status = `Next Player: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <div className="app">
      <h1>Tic Tac Toe</h1>
      <p className="status">{status}</p>
      <Board cells={cells} onCellClick={handleCellClick} />
      <button className="reset-button" onClick={handleReset}>
        Restart Game
      </button>
    </div>
  );
}

export default App;
