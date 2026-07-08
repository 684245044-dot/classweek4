class House {
constructor(
public room: number,
public bathroom: number,
public area: number,
public price: number,
public bedroom: number
) {}

show(): void {
console.log(`House: ${this.room} rooms, ${this.bathroom} bathrooms, ${this.area} sqm, Price: ${this.price} Baht, ${this.bedroom} bedrooms`);
}

changePrice(newPrice: number): void {
this.price = newPrice;
console.log(`Price changed to: ${this.price}`);
}
}

const house1 = new House(4, 3, 150, 1200000, 2);
house1.show();
house1.changePrice(1300000);

const house2 = new House(5, 4, 200, 1500000, 3);
house2.show();
house2.changePrice(1600000);