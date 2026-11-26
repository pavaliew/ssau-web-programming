function runPart2Ex1() {
    const countriesData = [
        "Россия Москва Санкт-Петербург Казань",
        "Швеция Стокгольм Гетеборг Мальме",
        "Германия Берлин Мюнхен Гамбург"
    ];

    const cityToCountry = new Map();
    for (const line of countriesData) {
        const [country, ...cities] = line.split(" ");
        for (const city of cities) {
            cityToCountry.set(city, country);
        }
    }

    const queries = ["Стокгольм", "Казань", "Мюнхен", "Париж"];
    for (const city of queries) {
        console.log(`${city} -> ${cityToCountry.get(city) ?? "Страна не найдена"}`);
    }
}