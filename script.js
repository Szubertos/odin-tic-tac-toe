function createPlayer (a) {
    this.symbol = a;
    this.name = "Player A";
}

createPlayer.prototype.setName = function(newName) {
    this.name = newName;
};

const game = (function () {
    let boardSize = 9;
    let boardTiles = [];
    for (let i=0; i<boardSize; i++) {
        boardTiles[i] = 'CLEAR';
    }
    function inputSymbol(symbol, tile) {
        if (symbol == 'X' || symbol == 'O') {
            boardTiles[tile] = symbol;
            if (checkWin(boardTiles, tile, Math.sqrt(boardSize))) {
                winGame();
            }
            for (let i=0; i<9; i++){
                getBoardState(i);
            }
            console.log("-------------------");
        } else {
            return;
        }
    }
    const winGame = () => gameOver = true;
    const getBoardState = (i) => console.log(boardTiles[i]);

    let gameOver = false;
    let lastPlayer = 'X';
    let tileInputed = -1;
    const playerOne = new createPlayer('O');
    let playerOneName = prompt("Please enter player One name");
    playerOne.setName(playerOneName);
    const playerTwo = new createPlayer('X');
    let playerTwoName = prompt("Please enter player Two name");
    playerTwo.setName(playerTwoName);

    while(gameOver == false) {
        tileInputed = -1;
        if (lastPlayer == 'X') {
            while (tileInputed<0 || tileInputed>9) {
                tileInputed = prompt("Input tile you want to click " + playerOneName);
            }
            inputSymbol('O', tileInputed);
            lastPlayer = 'O';
        } else {
            while (tileInputed<0 || tileInputed>9) {
                tileInputed = prompt("Input tile you want to click " + playerTwoName);
            }
            inputSymbol('X', tileInputed);
            lastPlayer = 'X';
        }
    }

    console.log("WIN");

     return {getBoardState, inputSymbol, winGame};
})();

function checkWin(board, tile, height) {
    console.log("tile" + tile);
    let symbol = board[tile];

    //check horizontal
    let rowUniform = true;
    let row = parseInt((tile)/height)+1;
    for (let i=(row-1)*height; i<(row-1)*height+height; i++) {
        if (board[i] != symbol) {
            rowUniform = false;
        }
        console.log(i + "   " + rowUniform + "   " +  row);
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
    if (tile == height*height-height || tile == height-1) {
        return false;
    }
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
    if (diagonal1Uniform) {
        return true;
    }
    //check diagonal /
    if (tile == height*height-1 || tile == 0) {
        return false;
    }
    let diagonal2Uniform = true;
    if(tile%(height-1)==0) {

    }
    for (let i=(height-1); i<=height*height-height; i+=height-1){
        if (board[i] != symbol) {
            diagonal2Uniform = false;
        }
    }
    if (tilesChecked<3) {
        diagonal2Uniform = false;
    }
    if (diagonal2Uniform) {
        return true;
    }
    return false;
}
