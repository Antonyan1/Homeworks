const Net = require("./net.js");

class GameOfLife {
    constructor(row, col) {
        
        this.net = new Net(row, col);
    }
    runGenerations(generations) {
        let currentNet = this.net;
        let allGenerations = [];

        for (let everyGen = 0; everyGen < generations; everyGen++) {
            let nextGen = currentNet.getNextGeneration();
            currentNet = nextGen;
            
            allGenerations.push(nextGen);
        }

        return allGenerations;
    }
    areAllStable(allGenerations) {
        for (let g = 0; g < allGenerations.length - 1; g++) {
            if (!allGenerations[g].isEqual(allGenerations[g + 1])) {
                return false
            }
        }
        return true
    }
    checkCycleMatches(currentNet, oldGenerations) {
        let matching = [];
        for (let everyGenerations = 0; everyGenerations < oldGenerations.length; everyGenerations++) {
            if (currentNet.isEqual(oldGenerations[everyGenerations])) {
                matching.push(everyGenerations);
            }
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