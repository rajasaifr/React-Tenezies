import Die from "./components/Die"
import {useState} from "react";
import { nanoid } from "nanoid";
import ReactConfetti from "react-confetti";
function App() {
  function generateAllNewDice() {    
    const arr = [];
    for(let i = 0; i < 10; i++) {
      arr[i] = {
        num: Math.floor(Math.random() * 6 + 1),
        isHeld: false,
        id: nanoid()
      }
    }
    return arr;
  }

  const [newDie, setNewDie] = useState(() => generateAllNewDice());
  
  // Correct game win logic
  const allHeld = newDie.every(die => die.isHeld);
  const firstValue = newDie[0].num;
  const allSameValue = newDie.every(die => die.num === firstValue);
  const gameWon = allHeld && allSameValue;

  function newGame() {
    setNewDie(generateAllNewDice());
  }

  function rollDice() {
    setNewDie(prevDie => {
      return prevDie.map((die) => {
        return die.isHeld ? die : {...die, num: Math.floor(Math.random() * 6 + 1)};
      });
    });
  }

  function hold(id) {
    setNewDie(prevDie => {
      return prevDie.map((btn) => {
        if(btn.id === id) {
          return {...btn, isHeld: !btn.isHeld};
        }
        return btn;
      });
    });
  }

  const diceElement = newDie.map((obj) => {
    return (
      <Die 
        key={obj.id}
        value={obj.num}
        isHeld={obj.isHeld}
        hold={() => hold(obj.id)}  // Pass a function, not just hold
        id={obj.id}
      />
    );
  });

  return(
    <main>
      {gameWon && <ReactConfetti width={window.innerWidth} height={window.innerHeight} />}
      <div role="status" aria-live="polite">
        {gameWon && <p>Congratulations! Press Play Again button to Start Again</p>}
      </div>
      <h1 className="title">Tenzies</h1>
      <p className="description">
        Roll until all dice are the same. Click each die to freeze it at its current value between rolls.
      </p>
      <div className="button-container">
        {diceElement}
      </div>
      <button 
        className="roll-dice" 
        onClick={gameWon ? newGame : rollDice}
        autoFocus={gameWon}
      >
        {gameWon ? `Play Again` : `ROLL`}
      </button>
    </main>
  );
}
export default App