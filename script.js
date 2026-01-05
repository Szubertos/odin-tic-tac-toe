function createPlayer (a) {
    this.symbol = a;
    this.name = "Player A";
}

createPlayer.prototype.setName = function(newName) {
    this.name = newName;
};

const game = (function () {
    //creating players
    const playerOne = new createPlayer('O');
    let playerOneName = prompt("Please enter player One name");
    playerOne.setName(playerOneName);
    document.getElementById("playerOneName").textContent = playerOneName;
    const playerTwo = new createPlayer('X');
    let playerTwoName = prompt("Please enter player Two name");
    playerTwo.setName(playerTwoName);
    document.getElementById("playerTwoName").textContent = playerTwoName;
    let currentPlayer = playerOne;
    //creating board
    let boardSize = -1;
    while (boardSize < 0 || boardSize > 16) {
        boardSize = prompt("Please input board height&width");
    }
    boardSize = boardSize * boardSize;
    let boardTiles = [];
    let gameboard = document.getElementById("gameboard");
    gameboard.style.fontSize = (120/(Math.sqrt(boardSize)))*3 + "px";
    const playerOneBoard = document.getElementById("playerOneName").parentElement;
    const playerTwoBoard = document.getElementById("playerTwoName").parentElement;
    playerOneBoard.classList.add("activePlayer");
    gameboard.style.gridTemplateColumns = "repeat("+Math.sqrt(boardSize)+", 1fr)";
    //filling board with cells
    for (let i=0; i<boardSize; i++) {
        boardTiles[i] = 'CLEAR';
        const gameTile = document.createElement("div");
        gameTile.classList.add("cell");
        gameTile.setAttribute('id', i);

        gameTile.addEventListener("click", function(event){
            event.preventDefault();
            if (boardTiles[gameTile.id] == "CLEAR") {
                inputSymbol(currentPlayer.symbol, gameTile.id);
                gameTile.textContent = currentPlayer.symbol;
                if (currentPlayer == playerOne) {
                    currentPlayer = playerTwo;
                    playerTwoBoard.classList.add("activePlayer");
                    playerOneBoard.classList.remove("activePlayer");
                } else {
                    currentPlayer = playerOne;
                    playerOneBoard.classList.add("activePlayer");
                    playerTwoBoard.classList.remove("activePlayer");            
                }
            }   
        })
        gameboard.appendChild(gameTile);
    }
    function inputSymbol(symbol, tile) {
        if (symbol == 'X' || symbol == 'O') {
            boardTiles[tile] = symbol;
            if (checkWin(boardTiles, tile, Math.sqrt(boardSize))) {
                winGame();
            }
        } else {
            return;
        }
    }
    const winGame = (function() {
        //creating pop up which informs the player that they won, and gives an option to restart the game
        const winBanner = document.createElement("div");
        winBanner.id="winbanner";
        const banner = document.createElement("label");
        banner.textContent = currentPlayer.name + " won!";
        const resetBtn = document.createElement("button");
        resetBtn.textContent = "Reset Game";
        resetBtn.addEventListener("click", function(event) {
            event.preventDefault();
            resetGame();
        })
        winBanner.appendChild(banner);
        winBanner.appendChild(resetBtn);
        document.body.appendChild(winBanner);
    })
    function resetGame() {
        for (let i=0; i<boardSize; i++) {
            let cell = document.getElementById(i);
            cell.textContent = "";
            boardTiles[i] = "CLEAR";
        }
        let winBanner = document.getElementById("winbanner");
        winBanner.remove();
    }

     return {inputSymbol, winGame};
})();

function checkWin(board, tile, height) {
    let symbol = board[tile];

    //check horizontal
    let rowUniform = true;
    let row = parseInt((tile)/height)+1;
    for (let i=(row-1)*height; i<(row-1)*height+height; i++) {
        if (board[i] != symbol) {
            rowUniform = false;
        }
    }
    if (rowUniform) {
        return true;
    }
    //check vertical
    let columnUniform = true;
    let column = ((tile)%height)+1;
    for (let i=column-1; i<height*height; i+= height) {
        if (board[i] != symbol) {
            columnUniform = false;
        }
    }
    if (columnUniform) {
        return true;
    }
    //check diagonal \
    let diagonal1Uniform = true;
    let tilesChecked = 0;
    for (let i=tile%(height+1); i<height*height; i+=height+1){
        tilesChecked++;
        if (board[i] != symbol) {
            diagonal1Uniform = false;
        }
    }
    if (tilesChecked<3) {
        diagonal1Uniform = false;
    }
    if (tile == height*height-height || tile == height-1) {
        diagonal1Uniform = false;
    }
    if (diagonal1Uniform) {
        return true;
    }

    //check diagonal /
    if (tile == height*height-1 || tile == 0) {
        return false;
    }
    let diagonal2Uniform = true;
    tilesChecked = 0;
    for (let i=(height-1); i<=height*height-height; i+=height-1){
        if (board[i] != symbol) {
            diagonal2Uniform = false;
        }
        tilesChecked++;
    }
    if (tilesChecked<height-1) {
        diagonal2Uniform = false;
    }
    if (diagonal2Uniform) {
        return true;
    }

    return false;
}
