const Cell = require("./cell.js");

class Net {
    constructor(row, col) {
        this.row = row;
        this.col = col;
        
        this.cells = [];
        for (let netRows = 0; netRows < this.row; netRows++) {
            this.cells.push([]);
            for (let netCol = 0; netCol < this.col; netCol++) {
                let cell = new Cell(netRows, netCol);
                this.cells[netRows].push(cell);
            }
        }
    }
    printNet() {
        for (let r = 0; r < this.row; r++) {
            let symbols = [];
            for (let c = 0; c < this.col; c++) {
                if (this.cells[r][c].status === true) {
                    symbols.push("■");
                } else {
                    symbols.push(".");
                }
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
                    if (this.cells[row + r][col + c].status === true) {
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

        if (this.cells[row][col].status === true) {
            if (neighbors < 2 || neighbors > 3) {
                return false;
            } else {
                return true;
            }
        } else {
            if (neighbors === 3) {
                return true;
            } else {
                return false;
            }
        }
    }
    getNextGeneration() {
        let newNet = new Net(this.row, this.col);
        
        for (let r = 0; r < this.row; r++) {
            for (let c = 0; c < this.col; c++) {
                let cellFuture = this.getNextCell(r, c);
                newNet.cells[r][c].setAlive(cellFuture);
            }
        }
        return newNet;
    }
    randomizeNet(density) {
        for (let r = 0; r < this.row; r++) {
            for (let c = 0; c < this.col; c++) {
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
        for (let r = 0; r < this.row; r++) {
            for (let c = 0; c < this.col; c++) {
                if (this.cells[r][c].status === true) {
                    aliveCells++
                }
            }
        }
        return aliveCells;
    }
    isEqual(net) {
        let isItStable = true;
        for (let r = 0; r < this.row; r++) {
            for (let c = 0; c < this.col; c++) {
                if (this.cells[r][c].status !== net.cells[r][c].status) {
                    isItStable = false
                }
            }
        }
        return isItStable;
    }
}

module.exports = Net;