function arrayRange(arr) {
    if (arr.length === 0) return 0;
    const { min, max } = arr.reduce(
        (acc, val) => ({
        min: val < acc.min ? val : acc.min,
        max: val > acc.max ? val : acc.max
        }),
        { min: arr[0], max: arr[0] }
    );
    return max - min;
}

function runPart1Ex6() {
    console.log("=== Часть 1, Упражнение 6 ===");
    const arr = [10, -4, 25, 3, 8];
    console.log("Массив:", arr);
    console.log("Размах (max - min):", arrayRange(arr)); // 29
}