console.log("Hello World!");

const gameboard = (function () {
    let boardSize = 9;
    let boardTiles = [];
    for (let i=0; i<boardSize; i++) {
        boardTiles[i] = 'CLEAR';
    }
    function inputSymbol(symbol, tile) {
        if (symbol == 'X' || symbol == 'O') {
            boardTiles[tile] = symbol;
            checkWin(boardTiles, tile, Math.sqrt(boardSize));
            //for (let i=0; i<9; i++){
            //    gameboard.getBoardState(i);
            //}
        } else {
            return;
        }
    }
    const getBoardState = (i) => console.log(boardTiles[i]);
    return {getBoardState, inputSymbol};
})();

function createPlayer (a) {
    this.symbol = a;
    this.name = "Player A";
}

createPlayer.prototype.setName = function(newName) {
    this.name = newName;
};

const game = (function () {
    const playerOne = new createPlayer('X');
    let playerOneName = prompt();
    playerOne.setName(playerOneName);
    const playerTwo = new createPlayer('O');
    let playerTwoName = prompt();
    playerTwo.setName(playerTwoName);


})();

function checkWin(board, tile, height) {
    console.log("tile" + tile);
    let symbol = board[tile];
    let win = false;
    if (board[tile] == board[tile+height] && board[tile] == board[tile+height+height]) {
        console.log("true");
        return true;
    } else if (board[tile] == board[tile+1] && board[tile] == board[tile+2]) {
        console.log("true");
        return true;
    } else if (board[tile] == board[tile+height+1] && board[tile] == board[tile+height+height+2]) {
        console.log("true");
        return true;
    }

    //check horizontal
    let rowUniform = true;
    let row = parseInt((tile)/height)+1;
    console.log("row " + row);
    for (let i=(row-1)*height; i<(row-1)*height+height; i++) {
        console.log("row i ==" + i);
        if (board[i] != symbol) {
            rowUniform = false;
        }
    }
    if (rowUniform) {
        console.log("win");
    }
    //check vertical
    let columnUniform = true;
    let column = ((tile)%height)+1;
    console.log("column " + column);
    for (let i=column-1; i<height*height; i+= height) {
        if (board[i] != symbol) {
            columnUniform = false;
        }
    }
    if (columnUniform) {
        console.log("wind");
    }
    //check diagonal \
    if (tile == height*height-height || tile == height-1) {
        return false;
    }
    let diagonal1Uniform = true;
    let tilesChecked = 0;
    for (let i=tile%(height+1); i<height*height; i+=height+1){
        console.log("diagonal i" + i);
        tilesChecked++;
        if (board[i] != symbol) {
            diagonal1Uniform = false;
        }
    }
    if (tilesChecked<3) {
        diagonal1Uniform = false;
    }
    if (diagonal1Uniform) {
        console.log("diagonal win")
    }
    //check diagonal /
    if (tile == height*height-1 || tile == 0) {
        return false;
    }
    let diagonal2Uniform = true;
    if(tile%(height-1)==0) {

    }
    for (let i=(height-1); i<=height*height-height; i+=height-1){
        console.log("diagonal2 i" + i);
        if (board[i] != symbol) {
            diagonal2Uniform = false;
        }
    }
    if (tilesChecked<3) {
        diagonal2Uniform = false;
    }
    if (diagonal2Uniform) {
        console.log("diagonal2 win");
    }

}
gameboard.inputSymbol('X', 2);
gameboard.inputSymbol('X', 6);
gameboard.inputSymbol('X', 4);
