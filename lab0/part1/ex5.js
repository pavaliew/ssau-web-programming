function indexOfAll(arr, target) {
    return arr
        .map((val, idx) => (val === target ? idx : -1))
        .filter((idx) => idx !== -1);
}

function runPart1Ex5() {
    console.log("=== Часть 1, Упражнение 5 ===");
    const arr = [0, 5, 0, 3, 0, 1];
    console.log("Массив:", arr);
    console.log("Позиции 0:", indexOfAll(arr, 0)); // [0, 2, 4]
}