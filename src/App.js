import './App.css';
import React, { useState } from 'react';

function App() {
const [currentChar, setCurrentChar] = useState('X');
const [winnerArray, setWinnerArray] = useState(Array(9).fill(null));
const [gameOver, setGameOver] = useState(false);

  // Check for a winner
  const checkWinner = (array) => {
    const winningCombinations = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ]; 
    for (let combination of winningCombinations) {
      const [a, b, c] = combination;
      if (array[a] && array[a] === array[b] && array[a] === array[c]) {
        setGameOver(true);
        return true;
      }
    }
    return false;  
  }       
  
  // Effect to check for a winner after each move
  React.useEffect(() => {
    if (checkWinner(winnerArray)) {
      setGameOver(true);
    } else if (!winnerArray.includes(null)) {
      setGameOver(true);
    }
  }, [winnerArray]);    

                                
  return (
    <div className="App">
      <header className="App-header">
        <h2>Cat Game</h2>
        <div className="game-board">
          {winnerArray.map((value, index) => (
            <button
              key={index}
              className="game-cell"
              onClick={() => {
                if (!value && !gameOver) {
                  const newWinnerArray = [...winnerArray];
                  newWinnerArray[index] = currentChar;
                  setWinnerArray(newWinnerArray);
                  setCurrentChar(currentChar === 'X' ? 'O' : 'X');
                }
              }}
            >
            {value}
            </button>
          ))}
        </div>
        <button
          className="reset-button"
          onClick={() => {
            setWinnerArray(Array(9).fill(null));
            setCurrentChar('X');
            setGameOver(false);
          }}
        >
          Reset Game
        </button>
        <p>Current Player: {currentChar}</p>
        <p>{gameOver ? 'Game Over!' : ''}</p>
        <p>Winner: {winnerArray.includes('X') ? 'X' : winnerArray.includes('O') ? 'O' : 'None'}</p>
      </header>
    </div>
  );
}

export default App;
