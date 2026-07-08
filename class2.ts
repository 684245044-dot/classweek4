class Car {
    brand: string;
    model: string;
    type: string;
    doors: number;
    engine: number;

    constructor(brand: string, model: string, type: string, doors: number, engine: number) {
        this.brand = brand;
        this.model = model;
        this.type = type;
        this.doors = doors;
        this.engine = engine;
    }

    show(): void {
        console.log(`Car brand: ${this.brand}, Model: ${this.model}, Type: ${this.type}, Doors: ${this.doors}, Engine: ${this.engine}`);
    }
    changeEngine(newEngine: number): void {
        this.engine = newEngine;
        console.log(`Engine changed to: ${this.engine}`);
    }
}

const car1 = new Car("Toyota", "Camry", "sedan", 4, 2000);
car1.show();

const car2 = new Car("Isuzu", "MUX", "truck", 5, 2500);
car2.show();
car2.changeEngine(2500);
car1.show();
car1.changeEngine(3000);
