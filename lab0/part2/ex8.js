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
        .then((result) => console.log("Случайное число:", result));
}