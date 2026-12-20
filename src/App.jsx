
import React, { useState } from "react";
import "./App.css";

function App() {
  // Store the board positions
  const [board, setBoard] = useState(Array(9).fill(""));

  // Store whose turn it is
  const [turn, setTurn] = useState("X");

  // Store the winner
  const [winner, setWinner] = useState(null);

  // Store the scores
  const [scores, setScores] = useState({
    X: 0,
    O: 0,
    draws: 0
  });

  // All possible winning combinations
  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  // Check whether X or O has won
  const checkWinner = (currentBoard) => {
    for (let combination of winningCombinations) {
      const [a, b, c] = combination;

      if (
        currentBoard[a] &&
        currentBoard[a] === currentBoard[b] &&
        currentBoard[b] === currentBoard[c]
      ) {
        return currentBoard[a];
      }
    }

    return null;
  };

  // Handle clicking a box
  const handleClick = (index) => {
    // Do not allow clicking filled boxes or playing after game ends
    if (board[index] !== "" || winner !== null) {
      return;
    }

    // Copy the existing board
    const updatedBoard = [...board];

    // Place X or O in the selected position
    updatedBoard[index] = turn;

    // Update the board
    setBoard(updatedBoard);

    // Check for a winner
    const winnerResult = checkWinner(updatedBoard);

    if (winnerResult) {
      setWinner(winnerResult);

      setScores({
        ...scores,
        [winnerResult]: scores[winnerResult] + 1
      });
    } 
    // Check for a draw
    else if (updatedBoard.every((cell) => cell !== "")) {
      setWinner("Draw");

      setScores({
        ...scores,
        draws: scores.draws + 1
      });
    } 
    // Change the turn
    else {
      setTurn(turn === "X" ? "O" : "X");
    }
  };

  // Restart only the current round
  const restartRound = () => {
    setBoard(Array(9).fill(""));
    setTurn("X");
    setWinner(null);
  };

  // Reset the entire game and scores
  const resetAll = () => {
    setBoard(Array(9).fill(""));
    setTurn("X");
    setWinner(null);

    setScores({
      X: 0,
      O: 0,
      draws: 0
    });
  };

  return (
    <div className="game-card">
      <h1>Tic-Tac-Toe</h1>

      {/* Scoreboard */}
      <div className="scoreboard">
        <div className="score">
          <span>X</span>
          <strong>{scores.X}</strong>
        </div>

        <div className="score">
          <span>Draws</span>
          <strong>{scores.draws}</strong>
        </div>

        <div className="score">
          <span>O</span>
          <strong>{scores.O}</strong>
        </div>
      </div>

      {/* Turn or winner message */}
      <h3 className="status">
        {winner === "Draw"
          ? "It's a Draw!"
          : winner
          ? `${winner} Wins!`
          : `Turn: ${turn}`}
      </h3>

      {/* Game board */}
      <div className="board">
        {board.map((cell, index) => (
          <button
            className={`cell ${cell ? "filled" : ""}`}
            key={index}
            onClick={() => handleClick(index)}
            disabled={cell !== "" || winner !== null}
          >
            {cell}
          </button>
        ))}
      </div>

      {/* Game buttons */}
      <div className="buttons">
        <button className="restart-btn" onClick={restartRound}>
          Restart Round
        </button>

        <button className="reset-btn" onClick={resetAll}>
          Reset All
        </button>

        {winner !== null && (
          <button className="play-btn" onClick={restartRound}>
            Play Again
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
