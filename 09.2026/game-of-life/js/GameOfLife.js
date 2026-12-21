class Cell {
    constructor () {

        this.status = ".";
    }
    setAlive (alive) {
        if (alive === true) {
            this.status = "■";
        } else {
            this.status = ".";
        }
    }
}
class Net {
    constructor(row, col) {
        this.row = row;
        this.col = col;
        
        this.cells = [];
        for (let netRows = 0; netRows < this.row; netRows++) {
            this.cells.push([]);
            for (let netCol = 0; netCol < this.col; netCol++) {
                let cell = new Cell();
                this.cells[netRows].push(cell);
            }
        }
    }
    printNet() {
        for (let r = 0; r < this.cells.length; r++) {
            let symbols = [];
            for (let c = 0; c < this.cells[0].length; c++) {
                symbols.push(this.cells[r][c].status);
            }
            console.log(symbols.join(" "));
        }
    }
    setAlive(coordinates) {
        for (let cyc = 0; cyc < coordinates.length; cyc++) {
            this.cells[coordinates[cyc][0]][coordinates[cyc][1]].setAlive(true);
        }
    }
    countAliveNeighbors(row, col) {
        let aliveNeigb = 0;
        for (let r = -1; r <= 1; r++) {
            for (let c = -1; c <= 1; c++) {
                if (this.cells[row + r] !== undefined && this.cells[row + r][col + c] !== undefined) {
                    if (this.cells[row + r][col + c].status === "■") {
                        if (!(r === 0 && c === 0)) {
                            aliveNeigb++
                        }
                    }
                }
            }
        }
        return aliveNeigb;
    }
    getNextCell(row, col) {
        let neighbors = this.countAliveNeighbors(row, col);

        if (this.cells[row][col].status === "■") {
            if (neighbors < 2 || neighbors > 3) {
                return "."
            } else {
                return "■";
            }
        } else {
            if (neighbors === 3) {
                return "■"
            } else {
                return "."
            }
        }
    }
    getNextGeneration() {
        let newNet = new Net(this.row, this.col);
        
        for (let r = 0; r < this.cells.length; r++) {
            for (let c = 0; c < this.cells[0].length; c++) {
                let cellFuture = this.getNextCell(r, c);
                if (cellFuture === ".") {
                    newNet.cells[r][c].setAlive(false);
                } else {
                    newNet.cells[r][c].setAlive(true);
                }
            }
        }
        return newNet;
    }
    randomizeNet(density) {
        for (let r = 0; r < this.cells.length; r++) {
            for (let c = 0; c < this.cells[0].length; c++) {
                if (Math.random() < density) {
                    this.cells[r][c].setAlive(true);
                } else {
                    this.cells[r][c].setAlive(false);
                }
            }
        }
    }
    countAlive() {
        let aliveCells = 0
        for (let r = 0; r < this.cells.length; r++) {
            for (let c = 0; c < this.cells[0].length; c++) {
                if (this.cells[r][c].status === "■") {
                    aliveCells++
                }
            }
        }
        return aliveCells;
    }
}
class GameOfLife {
    constructor(row, col) {
        this.row = row;
        this.col = col;

        this.net = new Net(row, col)
    }
    runGenerations(generations) {
        let originalNet = this.net
        let allGenerations = [this.net]

        for (let everyGen = 1; everyGen < generations; everyGen++) {
            let nextGen = this.net.getNextGeneration();
            this.net = nextGen;
            
            allGenerations.push(nextGen);
        }

        this.net = originalNet;
        return allGenerations;
    }
    isStable(net1, net2) {
        let isItStable = true;
        for (let r = 0; r < net1.cells.length; r++) {
            for (let c = 0; c < net1.cells[0].length; c++) {
                if (net1.cells[r][c].status !== net2.cells[r][c].status) {
                    isItStable = false
                }
            }
        }
        return isItStable;
    }
    areAllStable(allGenerations) {
        for (let g = 0; g < allGenerations.length - 1; g++) {
            if (!this.isStable(allGenerations[g], allGenerations[g + 1])) {
                return false
            }
        }
        return true
    }
    checkCycleMatches(currentNet, oldGenerations) {
        let matching = [];
        for (let everyGenerations = 0; everyGenerations < oldGenerations.length; everyGenerations++) {
            matching.push(everyGenerations + " Generation = " + this.isStable(currentNet, oldGenerations[everyGenerations]))
        }
        return matching;
    }
    getPeakAlive(allGenerations) {
        let peakAlive = allGenerations[0].countAlive()
        let peakGeneration = 0;

        for (let generations = 1; generations < allGenerations.length; generations++) {
            let nextNet = allGenerations[generations].countAlive()
            if (nextNet > peakAlive) {
                peakAlive = nextNet;
                peakGeneration = generations;
            }
        }
        return {
            alive: peakAlive,
            generation: peakGeneration
        }
    }
}
let game = new GameOfLife(5, 5);

game.net.setAlive([[2, 1], [2, 2], [2, 3]]);

let generations = game.runGenerations(4);

console.log(game.getPeakAlive(generations));
console.log(game.areAllStable(generations));

generations[1].printNet();