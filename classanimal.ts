class Animal {
constructor(
    public species: string,
    public sound: string
) {}

makeSound(): void {
    console.log(`The ${this.species} says ${this.sound}`);
}
}

const dog = new Animal("Dog", "Bow-wow");
dog.makeSound();

const cat = new Animal("Cat", "Meow-Meow");
cat.makeSound();