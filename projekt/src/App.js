import './App.css';
import './Game.css'
import { useState } from 'react';

import Game from './Game';
const App=()=>{
  const [started, setStarted] = useState(false);
  return (
    <div className="app">
      {!started ? (
        <div className="start-screen">
          <h1>Tic Tac Toe</h1>
          <button className="start-button" onClick={() => setStarted(true)}>
            Start Game
          </button>
        </div>
      ) : (
        <Game />
      )}
    </div>
  );
}

export default App;