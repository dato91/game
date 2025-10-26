import "./App.css";
import { useEffect, useState } from "react";
function App() {
  const [address, setAdress] = useState("./dice-1.png");
  const [current, setCurrent] = useState(0);
const [player, setPlayer] = useState(false);
const [leftPlayer, setLeftPlayer] = useState(0);
const [rightPlayer, setRightPlayer] = useState(0);

console.log('test');
function newgame() {
  
  setCurrent(0);
  setPlayer(false);
  setLeftPlayer(0);
  setRightPlayer(0);
}




useEffect(() => {
  if (leftPlayer >= 50) {
    alert("Player 1 Winner!") ;
  } else if (rightPlayer >= 50) {
    alert("Player 2 Winner!");
  }
}, [leftPlayer, rightPlayer]);


  function RandomNumber() {
    const x = Math.floor(Math.random() * 6) + 1;
    

    if (x !== 1) {
      setCurrent(current + x);
    } else {
      setCurrent(0);
      setPlayer(!player);
    }

    if (x === 1) {
      setAdress("./dice-1.png");
    } else if (x === 2) {
      setAdress("./dice-2.png");
    } else if (x === 3) {
      setAdress("./dice-3.png");
    } else if (x === 4) {
      setAdress("./dice-4.png");
    } else if (x === 5) {
      setAdress("./dice-5.png");
    } else if (x === 6) {
      setAdress("./dice-6.png");
    }
  }

function Hold() {
  if (player === false) {
    setLeftPlayer(leftPlayer + current);
  } else {
    setRightPlayer(rightPlayer + current);
  }
setPlayer(!player);
setCurrent(0);
}



  return (
    <>
      <main>
        <div className="mainBox">
          <div className="box1" style={{backgroundColor: player === false ? 'rgba(81, 0, 195, 1)' : 'rgba(142, 9, 13, 1)'}} >
            <h1 className="player1">Player 1</h1>
            <span className="livePoint1">{leftPlayer}</span>
            <div className="currentBox">
              <span className="current">CURRENT</span>
              <span className="currentPoint">{player === false ? current : 0 }</span>
            </div>
          </div>
          <div className="box2"style={{backgroundColor: player === false ? 'rgba(17, 221, 65, 1)' : 'rgba(210, 235, 16, 1)'}} >
            <h1 className="player1">Player 2</h1>
            <span className="livePoint2">{rightPlayer}</span>
            <div className="currentBox">
              <span className="current">CURRENT</span>
              <span className="currentPoint">{player === true ? current : 0}</span>
            </div>
          </div>
          <button onClick={RandomNumber} className="rollDice">
            Roll Dice
          </button>
          <button onClick={Hold} className="hold">Hold</button>
          <button onClick={newgame} className="newgame">Restart</button>
          <img src={address} />
        </div>
      </main>
    </>
  );
}

export default App;
