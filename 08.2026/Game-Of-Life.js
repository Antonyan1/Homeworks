function makeNet(row, col) {
    let net = [];
    for(let r = 0; r < row; r++) {
        net.push([]);
        for (let c = 0; c < col; c++) {
            net[r].push(".");
        }
    }
    return net;
}

function printNet(net) {
    for (let r = 0; r < net.length; r++) {
        console.log(net[r].join(" "));
    }
}

function setAlive(net, coordinates) {
    for (let cyc = 0; cyc < coordinates.length; cyc++) {
        net[coordinates[cyc][0]][coordinates[cyc][1]] = "■";
    }
}

function countAliveNeighbors(net, row, col) {
    let aliveNeigb = 0;
    for (let r = -1; r <= 1; r++) {
        for (let c = -1; c <= 1; c++) {
            
            if (net[row + r] !== undefined && net[row + r][col + c] !== undefined) {
                if (net[row + r][col + c] === "■") {
                    if (!(r === 0 && c === 0)) {
                        aliveNeigb++
                    }
                }
            }
        }
    }
    return aliveNeigb;
}

function getNextCell(net, row, col) {
    let neighbors = countAliveNeighbors(net, row, col);

    if (net[row][col] === "■") {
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

function getNextGeneration(net) {
    let newNet = makeNet(net.length, net[0].length);
    for (let r = 0; r < net.length; r++) {
        for (let c = 0; c < net[0].length; c++) {
            let cellFuture = getNextCell(net, r, c);
            newNet[r][c] = cellFuture; 
        }
    }
    return newNet;
}

function runGenerations(net, generations) {
    let allGenerations = [net]
    let nowGen = net;
    for (let everyGen = 1; everyGen < generations; everyGen++) {
        let nextGen = getNextGeneration(nowGen);
        allGenerations.push(nextGen);
        nowGen = nextGen;

    }
    for (let consoleLog = 0; consoleLog < generations; consoleLog++) {
        console.log("Generation " + consoleLog);
        printNet(allGenerations[consoleLog]);
    }
    return allGenerations;
}

function randomizeNet(net, density) {
    for (let r = 0; r < net.length; r++) {
        for (let c = 0; c < net[0].length; c++) {
            if (Math.random() < density) {
                net[r][c] = "■";
            } else {
                net[r][c] = "."
            }
        }
    }
}
function countAlive(net) {
    let aliveCells = 0
    for (let r = 0; r < net.length; r++) {
        for (let c = 0; c < net[0].length; c++) {
            if (net[r][c] === "■") {
                aliveCells++
            }
        }
    }
    return aliveCells;
}

function isStable(net1, net2) {
    let isItStable = true;
    for (let r = 0; r < net1.length; r++) {
        for (let c = 0; c < net1[0].length; c++) {
            if (net1[r][c] !== net2[r][c]) {
                isItStable = false
            }
        }
    }
    return isItStable;
}

function checkCycleMatches(currentNet, oldGenerations) {
    let matching = []
    for (let everyGenerations = 0; everyGenerations < oldGenerations.length; everyGenerations++) {
        matching.push(everyGenerations + " Generation = " + isStable(currentNet, oldGenerations[everyGenerations]))
    }
    return matching;
}

function getPeakAlive(allGenerations) {
    let peakAlive = countAlive(allGenerations[0]);
    let peakGeneration = 0;
    for (let generations = 1; generations < allGenerations.length; generations++) {
        let nextNet = countAlive(allGenerations[generations]);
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
function saveNet(net) {
    let savedNet = ""

    for (let r = 0; r < net.length; r++) {
        for (let c = 0; c < net[0].length; c++) {
            savedNet = savedNet + net[r][c];
        }
        savedNet = savedNet + "|"
        if (r === net.length - 1) {
            savedNet = savedNet.slice(0, -1);
        }
    }

    return savedNet;
}

function loadNet(savedNet) {
    let rows = savedNet.split("|");
    let net = [];
    
    for (let r = 0; r < rows.length; r++) {
        net.push([]);

        for (let c = 0; c < rows[r].length; c++) {
            net[r].push(rows[r][c]);
        }

    }

    return net;
}

function areAllStable(allGenerations) {
    for (let g = 0; g < allGenerations.length - 1; g++) {
        if (!isStable(allGenerations[g], allGenerations[g + 1])) {
            return false
        }
    }
    return true
}
// BLOCK
let blockNet = makeNet(6, 6);

setAlive(blockNet, [
    [2, 2],
    [2, 3],
    [3, 2],
    [3, 3]
]);

let blockGenerations = runGenerations(blockNet, 10);

console.log("Block:");
console.log(areAllStable(blockGenerations));


// BLINKER
let blinkerNet = makeNet(7, 7);

setAlive(blinkerNet, [
    [3, 2],
    [3, 3],
    [3, 4]
]);

let blinkerGenerations = runGenerations(blinkerNet, 3);

console.log("Blinker:");
console.log(isStable(blinkerGenerations[0], blinkerGenerations[2]));


// GLIDER
let gliderNet = makeNet(10, 10);

setAlive(gliderNet, [
    [1, 2],
    [2, 3],
    [3, 1],
    [3, 2],
    [3, 3]
]);

let gliderGenerations = runGenerations(gliderNet, 5);


// RANDOM
let randomNet = makeNet(20, 20);

randomizeNet(randomNet, 0.3);

let randomGenerations = runGenerations(randomNet, 50);


// PEAK ALIVE
console.log("Peak:");
console.log(getPeakAlive(randomGenerations));


// SAVE / LOAD
let savedNet = saveNet(blockNet);
let loadedNet = loadNet(savedNet);

console.log("Save / Load:");
console.log(isStable(blockNet, loadedNet));


// CYCLE
console.log("Cycle:");
console.log(
    checkCycleMatches(
        blinkerGenerations[2],
        [
            blinkerGenerations[0],
            blinkerGenerations[1]
        ]
    )
);