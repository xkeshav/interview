import { useState } from 'react';

const winningPattern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 4, 8],
  [2, 4, 6],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
];

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [player, setPlayer] = useState('X');
  const getWinner = (board: any) => {
    for (const [a, b, c] of winningPattern) {
      if (board[a] && board[a] === board[c] && board[b] === board[c]) {
        return board[a];
      }
    }
    return null;
  };
  const winner = getWinner(board);
  const isDraw = !winner && board.every((cell) => cell !== null);

  const status = winner ? `Player ${winner} wins!` : isDraw ? "It's a draw!" : `Player ${player}'s turn`;

  const handleClick = (index: number) => {
    if (board[index] || winner || isDraw) return;
    const newBoard = [...board];
    newBoard[index] = player;
    setBoard(newBoard);
    setPlayer((p) => (p === 'X' ? 'O' : 'X'));
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setPlayer('X');
  };

  return (
    <div>
      <h3>{status}</h3>
      <div className="board">
        {board.map((cell, i) => (
          <button key={i} onClick={() => handleClick(i)} className="cell" disabled={!!cell || !!winner || isDraw}>
            {cell}
          </button>
        ))}
      </div>
      <br/>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}
