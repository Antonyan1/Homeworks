class Cell {
    constructor (row, col) {
        this.row = row;
        this.col = col;

        this.status = false;
    }

    setAlive(alive) {
        this.status = alive;
    }
}
module.exports = Cell;