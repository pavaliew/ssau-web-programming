function setMap(set, callback) {
    const result = new Set();
    for (const item of set) {
        result.add(callback(item, set));
    }
    return result;
}

function setFilter(set, predicate) {
    const result = new Set();
    for (const item of set) {
        if (predicate(item, set)) {
        result.add(item);
        }
    }
    return result;
}

function setForEach(set, callback) {
    for (const item of set) {
        callback(item, set);
    }
}

function runPart1Ex7() {
    console.log("=== Часть 1, Упражнение 7 ===");
    const nums = new Set([1, 2, 3, 4]);
    console.log("Исходное множество:", nums);
    console.log("setMap (* 2):", setMap(nums, (x) => x * 2));
    console.log("setFilter (чётные):", setFilter(nums, (x) => x % 2 === 0));
    setForEach(nums, (x) => console.log("setForEach элемент:", x));
}