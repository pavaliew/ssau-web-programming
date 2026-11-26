function runPart1Ex3() {
    const test = "Это строка, которая формируется средствами JavaScript";

    console.log(`Подстрока с индексами от 12 до 18: "${test.slice(12, 18)}"`);
    console.log(`Подстрока с индексами от 42 до 46: "${test.slice(42, 46)}"`);

    const targets = ["а", "ми", "ст"];
    for (const sub of targets) {
        console.log(`Первое вхождение букв «${sub}» в данную строку начинается с индекса ${test.indexOf(sub)}`);
        console.log(`Последнее вхождение букв «${sub}» в данную строку начинается с индекса ${test.lastIndexOf(sub)}`);
    }
}