function runPart1Ex2() {
    const daysInMonth = {
        январь: 31, февраль: 28, март: 31, апрель: 30,
        май: 31, июнь: 30, июль: 31, август: 31,
        сентябрь: 30, октябрь: 31, ноябрь: 30, декабрь: 31
    };

    const input = prompt("Введите название месяца по-русски:");
    const month = input ? input.trim().toLowerCase() : "";

    if (month in daysInMonth) {
        alert(`Количество дней в месяце «${month}»: ${daysInMonth[month]}`);
    } else {
        alert("Некорректное название месяца.");
    }
}