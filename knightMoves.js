
function knightMoves(start, end) {

    const moves = [
        [2, 1], [2, -1], [-2, 1], [-2, -1], 
        [1, 2], [1, -2], [-1, 2], [-1, -2]
    ]

    const checkBoundary = ([x, y]) => {
        return x >= 0 && x < 8 && y >=0 && y < 8;
    }

    if (!checkBoundary(start) || !checkBoundary(end)) {
        throw new Error("Out of bounds");
    }

    const startKey = start.toString();
    const endKey = end.toString();

    if (startKey === endKey) {
        console.log(`You made it in 0 moves! Here is your path:`)
        console.log(start);
        return;
    }

    const queue = [start];
    const visited = new Set([startKey]);
    const parents = new Map();

    while (queue.length > 0) {
        const currentSpace = queue.shift();

        for (const [dx, dy] of moves) {
            const nextSpace = [currentSpace[0] + dx, currentSpace[1] + dy];
            const nextKey = nextSpace.toString();

            if (checkBoundary(nextSpace) && !visited.has(nextKey)) {
                parents.set(nextKey, currentSpace);

                visited.add(nextKey);
                queue.push(nextSpace);

                if (nextKey === endKey) {
                    return printPath(parents, start, end);
                }
            }
        }
    }
}

function printPath(parents, start, end) {
    let path = [end];
    let currentNode = end;

    while (currentNode.toString() !== start.toString()) {
        currentNode = parents.get(currentNode.toString());
        path.push(currentNode);
    }

    const shortestPath = path.reverse();

    console.log(`You made it in ${shortestPath.length - 1} moves! Here is your path:`);
    shortestPath.forEach((coord) => {
        console.log(coord);
    })

    return shortestPath;
}

console.log(knightMoves([3, 3],[4, 3]));