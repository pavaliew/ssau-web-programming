class FairyCharacter {
    constructor(name, health) {
        this._name = name;
        this._health = health;
    }

    get name() { return this._name; }
    set name(value) {
        if (!value) throw new Error("Имя не может быть пустым");
        this._name = value;
    }

    get health() { return this._health; }
    set health(value) { this._health = Math.max(0, value); }

    introduce() {
        return `Я сказочный персонаж ${this._name}, здоровье: ${this._health}.`;
    }

    heal(amount) {
        this.health = this._health + amount;
        return `${this._name} восстановил здоровье до ${this._health}.`;
    }
}

class Dragon extends FairyCharacter {
    constructor(name, health, firePower, wingspan) {
        super(name, health);
        this._firePower = firePower;
        this._wingspan = wingspan;
    }

    get firePower() { return this._firePower; }
    set firePower(value) { this._firePower = Math.max(0, value); }

    get wingspan() { return this._wingspan; }
    set wingspan(value) { this._wingspan = Math.max(1, value); }

    introduce() {
        return `${super.introduce()} Я дракон с силой огня ${this._firePower} и размахом крыльев ${this._wingspan} м.`;
    }

    breatheFire(target) {
        return `${this.name} дышит огнём на ${target} с силой ${this._firePower}!`;
    }

    fly() {
        return `${this.name} взлетает, расправив крылья на ${this._wingspan} м.`;
    }
}

function runPart2Ex6() {
    console.log("=== Часть 2, Упражнение 6 ===");
    const hero = new FairyCharacter("Эльф", 100);
    console.log(hero.introduce());
    console.log(hero.heal(20));

    const smaug = new Dragon("Смауг", 500, 95, 30);
    console.log(smaug.introduce());
    console.log(smaug.breatheFire("крепость"));
    console.log(smaug.fly());
}