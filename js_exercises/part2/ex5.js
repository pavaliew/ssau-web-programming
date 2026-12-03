function delay(f, ms) {
    return function (...args) {
        setTimeout(() => f.apply(this, args), ms);
    };
}

function runPart2Ex5() {
    console.log("=== Часть 2, Упражнение 5 ===");
    function show(x) {
        console.log("Вызов с задержкой:", x);
    }

    const f1000 = delay(show, 1000);
    const f1500 = delay(show, 1500);

    console.log("Запущены f1000 и f1500...");
    f1000("test (1000 мс)");
    f1500("test (1500 мс)");
}