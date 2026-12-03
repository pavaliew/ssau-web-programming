function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) return false;
  }
  return true;
}

function getPrimes(from, to) {
    const primes = [];
    for (let i = from; i <= to; i++) {
        if (isPrime(i)) primes.push(i);
    }
    return primes;
}

function printNumbersInterval(from, to) {
    const primes = getPrimes(from, to);
    let idx = 0;

    const timerId = setInterval(() => {
        if (idx >= primes.length) {
            clearInterval(timerId);
            return;
        }
        console.log("setInterval:", primes[idx++]);
    }, 2000);
}

function printNumbersTimeout(from, to) {
    const primes = getPrimes(from, to);
    let idx = 0;

    function tick() {
        if (idx >= primes.length) return;
        console.log("setTimeout:", primes[idx++]);
        setTimeout(tick, 2000);
    }

    setTimeout(tick, 2000);
}

function runPart2Ex4() {
    console.log("=== Часть 2, Упражнение 4 ===");
    console.log("Запущен вывод простых чисел от 2 до 10 каждые 2 секунды...");
    printNumbersInterval(2, 10);
    printNumbersTimeout(2, 10);
}