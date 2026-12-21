let game = new Net(12, 40);
let history = [];
let gameContainer = document.getElementById("game");

for (let rows = 0; rows < game.rows; rows++) {
    for (let cols = 0; cols < game.cols; cols++) {
        let cell = document.createElement("div");
        gameContainer.appendChild(cell);

        cell.addEventListener("click", function () {    
            if (cell.style.backgroundColor === "whitesmoke") {
                cell.style.backgroundColor = "rgb(69, 69, 69)";
                game.cells[rows][cols].setAlive(false);
            } else {
                cell.style.backgroundColor = "whitesmoke";
                game.cells[rows][cols].setAlive(true);
            }
        });
    }
}

let nextButton = document.getElementById("nextButton");
nextButton.addEventListener("click", function () {
    let index = 0;

    let newNet = game.getNextGeneration();
    let cells = gameContainer.querySelectorAll("div");
    for (let row = 0; row < newNet.length; row++) {
        for (let col = 0; col < newNet[0].length; col++) {
            let cellColor
            if (newNet[row][col].isAlive === true) {
                cellColor = "whitesmoke"
            } else {
                cellColor = "rgb(69, 69, 69)"
            }
            cells[index].style.backgroundColor = cellColor;
            
            index++
        }
    }

    history.push(game.cells);
    game.cells = newNet;
})

let clearButton = document.getElementById("clearButton");
clearButton.addEventListener("click", function () {
    let cells = gameContainer.querySelectorAll("div");
    let index = 0;
    for (let row = 0; row < game.cells.length; row++) {
        for (let col = 0; col < game.cells[0].length; col++) {
            game.cells[row][col].setAlive(false);
            cells[index].style.backgroundColor = "rgb(69, 69, 69)";
            index++;
        }
    }
    history = [];

    clearInterval(intervalId);
    intervalId = null;
    startButton.textContent = "START";
})

let startButton = document.getElementById("startButton");
let intervalId = null;
startButton.addEventListener("click", function () {
    if (intervalId === null) {
        intervalId = setInterval(function () {
            nextButton.click();
        }, 500);

        startButton.textContent = "PAUSE";
    } else {
        clearInterval(intervalId);
        intervalId = null;

        startButton.textContent = "START";
    }
});

let backButton = document.getElementById("backButton");
backButton.addEventListener("click", function () {
    if (history.length > 0) {
        game.cells = history.pop();

        let cells = gameContainer.querySelectorAll("div");
        let index = 0;

        for (let row = 0; row < game.cells.length; row++) {
            for (let col = 0; col < game.cells[0].length; col++) {
                if (game.cells[row][col].isAlive === true) {
                    cells[index].style.backgroundColor = "whitesmoke";
                } else {
                    cells[index].style.backgroundColor = "rgb(69, 69, 69)";
                }
                index++;
            }
        }
    }
});