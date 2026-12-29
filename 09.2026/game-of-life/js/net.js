class Net {
    constructor(rows, cols) {
        this.rows = rows;
        this.cols = cols;

        this.cells = this.net();
    }
    net () {
        let cells = [];
        for (let r = 0; r < this.rows; r++) {
            cells.push([]);
            for (let c = 0; c < this.cols; c++) {
                let cell = new Cell(r, c);
                cells[r].push(cell);
            }
        }
        return cells;
    }
    /**
     * 
     * @param {Array} coordinates is an 2D array of cells  
     */
    setAlive(coordinates) {
        for (let cyc = 0; cyc < coordinates.length; cyc++) {
            let coordinate = coordinates[cyc];
            let row = coordinate[0];
            let col = coordinate[1];

            this.cells[row][col].setAlive(true);
        }
    }

    print() {
        for (let r = 0; r < this.cells.length; r++) {
            // senc chi ashxatelu
            console.log(this.cells[r].join(" "));
        }
    }
    countAliveNeighbors(row, col) {
        let aliveNeigb = 0;
        for (let r = -1; r <= 1; r++) {
            for (let c = -1; c <= 1; c++) {        
                if (this.cells[row + r] !== undefined && this.cells[row + r][col + c] !== undefined) {
                    if (this.cells[row + r][col + c].isAlive === true) {
                        if (!(r === 0 && c === 0)) {
                            aliveNeigb++
                        }
                    }
                }
            }
        }
        return aliveNeigb;
    }
    setCellsNextState(row, col) {
        let neighbors = this.countAliveNeighbors(row, col);
        let cell = this.cells[row][col];
        if (cell.isAlive === true && (neighbors < 2 || neighbors > 3)) {
            return false;
        } else if(cell.isAlive === false && neighbors === 3) {
            return true;
        } else {
            return cell.isAlive;
        }
    }

    getNextGeneration() {
        let newNet = this.net();
        for (let r = 0; r < this.cells.length; r++) {
            for (let c = 0; c < this.cells[0].length; c++) {
                let cellFuture = this.setCellsNextState(r, c);
                newNet[r][c].setAlive(cellFuture);
            }
        }
        return newNet;
    }
    randomizeNet(density) {
        for (let r = 0; r < this.cells.length; r++) {
            for (let c = 0; c < this.cells[0].length; c++) {
                this.cells[r][c].setAlive(Math.random() < density);                
            }
        }
        return
    }
    countAlive() {
        let aliveCells = 0
        for (let r = 0; r < this.cells.length; r++) {
            for (let c = 0; c < this.cells[0].length; c++) {
                if (this.cells[r][c].isAlive === true) {
                    aliveCells++
                }
            }
        }
        return aliveCells;
    }
    saveNet() {
       
    }
    loadNet() {
        
    }
}
