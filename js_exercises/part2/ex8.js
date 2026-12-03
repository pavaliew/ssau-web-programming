function invokeAfterDelay(fn, delayMs) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
        try {
            resolve(fn());
        } catch (err) {
            reject(err);
        }
        }, delayMs);
    });
}

function runPart2Ex8() {
    console.log("=== Часть 2, Упражнение 8 ===");
    console.log("Ожидание 1 секунду...");
    invokeAfterDelay(() => Math.random(), 1000)
        .then((result) => console.log("Случайное число (тест 1):", result));

    console.log("Ожидание 3 секунды...");
    invokeAfterDelay(() => Math.random(), 3000)
        .then((result) => console.log("Случайное число (тест 2):", result));
    
    console.log("Ожидание 2 секунды...");
    invokeAfterDelay(() => Math.random(), 2000)
        .then((result) => console.log("Случайное число (тест 3):", result));
}