class Laptop {
    brand: string;
    price: number;
    cpu: string;
    constructor(brand: string, price: number, cpu: string) {
        this.brand = brand;
        this.price = price;
        this.cpu = cpu;
    }
    show() : void {
        console.log(`Laptop brand: ${this.brand}, Price: ${this.price}, CPU: ${this.cpu}`);
    }
}
const Laptop1 = new Laptop("Dell", 25000, "Intel i5");
Laptop1.show();

const Laptop2 = new Laptop("HP", 26500, "Intel i7");
Laptop2.show();
