const board = document.getElementById("board");
const status = document.getElementById("status");
let currentPlayer = "X";
let cells = Array(9).fill("");
let gameOver = false;
 status.innerText = "AI (Player O) Wins!";
    gameOver = true;
   else if (!cells.includes("")) 
    status.innerText = "It's a Draw!";
    gameOver = true;
   else 
    currentPlayer = "X";
    status.innerText = "Player X's Turn";
  

function findBestMove() 
  for (let i = 0; i < 9; i++) 
    if (cells[i] === "") return i; // simple AI: pick first empty
  

function checkWin() 
  const combos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  return combos.some(combo =>
    combo.every(index => cells[index] === currentPlayer)
  );


function resetGame() 
  cells = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  createBoard();
  if (mode) status.innerText = `Mode:{mode === 'ai' ? 'AI' : '2 Player'} - Player X's Turn`;
  else status.innerText = "Choose a mode to start";
}

createBoard();