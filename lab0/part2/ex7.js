class FormatError extends SyntaxError {
    constructor(message) {
        super(message);
        this.name = "FormatError";
    }
}

function runPart2Ex7() {
    console.log("=== Часть 2, Упражнение 7 ===");
    const err = new FormatError("ошибка форматирования");
    console.log("message:", err.message);
    console.log("name:", err.name);
    console.log("stack:", err.stack);
    console.log("instanceof FormatError:", err instanceof FormatError);
    console.log("instanceof SyntaxError:", err instanceof SyntaxError);
}