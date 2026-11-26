function sum(a) {
  return function (b) {
    return a + b;
  };
}

function runPart2Ex3() {
  console.log("=== Часть 2, Упражнение 3 ===");
  console.log("sum(1)(2) =", sum(1)(2));   // 3
  console.log("sum(5)(-1) =", sum(5)(-1)); // 4
}