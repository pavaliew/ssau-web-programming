function runPart2Ex2() {
    let messages = [
        { text: "Hello", from: "John" },
        { text: "How goes?", from: "John" },
        { text: "See you soon", from: "Alice" }
    ];

    const readMessages = new WeakSet();

    readMessages.add(messages[0]);
    readMessages.add(messages[1]);

    console.log("Прочитано ли сообщение 0:", readMessages.has(messages[0])); // true
    console.log("Прочитано ли сообщение 2:", readMessages.has(messages[2])); // false

    // При удалении из массива объект автоматически станет доступен для сборки мусора
    messages.shift();
}