function runPart1Ex4() {
    const count = Number(prompt("Введите количество сообщений:"));
    const messages = [];

    for (let i = 0; i < count; i++) {
        const date = prompt(`Сообщение ${i + 1}. Введите дату (например, 2026-11-26):`);
        const sender = prompt(`Сообщение ${i + 1}. Введите отправителя:`);
        messages.push({ date, sender });
    }

    // 1. Сортировка по дате
    messages.sort((a, b) => new Date(a.date) - new Date(b.date));
    console.log("После сортировки по дате:", JSON.parse(JSON.stringify(messages)));

    // 2. Сортировка по отправителю
    messages.sort((a, b) => a.sender.localeCompare(b.sender, "ru"));
    console.log("После сортировки по отправителю (порядок по дате сохранен):", messages);
}