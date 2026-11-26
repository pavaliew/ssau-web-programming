function union(set1, set2) {
    return new Set([...set1, ...set2]);
}

function intersection(set1, set2) {
    return new Set([...set1].filter((x) => set2.has(x)));
}

function difference(set1, set2) {
    return new Set([...set1].filter((x) => !set2.has(x)));
}

function runPart1Ex8() {
    console.log("=== Часть 1, Упражнение 8 ===");
    const a = new Set([1, 2, 3]);
    const b = new Set([2, 3, 4]);
    console.log("A:", a, "B:", b);
    console.log("Объединение:", union(a, b));
    console.log("Пересечение:", intersection(a, b));
    console.log("Разность (A \\ B):", difference(a, b));
}