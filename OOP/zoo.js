class Animal {
    constructor(name, species, sound) {
        this.name = name;
        this.species = species;
        this.sound = sound;
        this.health = 100;
    }

    speak() {
        console.log(`${this.name} says: ${this.sound}!`);
    }

    eat(food) {
        this.health = this.health + 10;
        console.log(`${this.name} eats ${food}. Health is now ${this.health}`);
    }

    status() {
        console.log(`${this.name} | Species: ${this.species} | HP: ${this.health}`);
    }
}

const testAnimal = new Animal("Buddy", "Dog", "Woof");
testAnimal.speak();
testAnimal.eat("bone");
testAnimal.status();


class Lion extends Animal {

    constructor(name) {
        super(name, "Lion", "ROAAARRR");
        this.mane = true;
        this.prideSize = 0;
    }

    speak() {
        console.log(`${this.name} opens its mighty jaws and ROARS!`);
    }

    hunt(prey) {
        console.log(`${this.name} crouches and pounces on ${prey}!`);
    }

    leadPride(count) {
        this.prideSize = count;
        console.log(`${this.name} leads a pride of ${count} lions.`);
    }
}

const simbaTest = new Lion("Simba");
simbaTest.speak();
simbaTest.eat("zebra");
simbaTest.hunt("gazelle");
simbaTest.leadPride(5);
simbaTest.status();


class Penguin extends Animal {

    constructor(name) {
        super(name, "Penguin", "SQUAWK");
        this.canFly = false;
        this.fishCaught = 0;
    }

    speak() {
        console.log(`${this.name} waddles over and goes SQUAWK SQUAWK!`);
    }

    swim() {
        console.log(`${this.name} leaps into the water and zooms like a torpedo!`);
    }

    catchFish() {
        this.fishCaught++;
        console.log(`${this.name} snaps up a fish! Total: ${this.fishCaught}`);
    }
}

const penguin = new Penguin("Pingu");
penguin.speak();
penguin.swim();
penguin.catchFish();
penguin.catchFish();
penguin.eat("herring");


class Zoo {
    constructor(name) {
        this.name = name;
        this.animals = [];
    }

    addAnimal(animal) {
        this.animals.push(animal);
        console.log(`${animal.name} has joined ${this.name}!`);
    }

    morningCallout() {
        console.log(`\n=== Good morning from ${this.name}! ===`);
        this.animals.forEach(animal => animal.speak());
    }

    feedAll(food) {
        console.log(`\n--- Feeding time! Everyone gets ${food} ---`);
        this.animals.forEach(animal => animal.eat(food));
    }

    showRoster() {
        console.log(`\n=== ${this.name} has ${this.animals.length} animals ===`);
        this.animals.forEach(animal => animal.status());
    }
}

const zoo = new Zoo("Sunrise Safari Park");


const simba = new Lion("Simba");
const pingu = new Penguin("Pingu");
/*const polly   = new Parrot("Polly", "red");
const slither = new Snake("Slither", true);

polly.learnPhrase("Polly wants a cracker!");
polly.learnPhrase("Who's a pretty bird?");*/


zoo.addAnimal(simba);
zoo.addAnimal(pingu);
//zoo.addAnimal(polly);
//zoo.addAnimal(slither);


simba.hunt("wildebeest");
simba.leadPride(7);
pingu.swim();
pingu.catchFish();
pingu.catchFish();
//slither.coil();
//slither.strike("zookeeper boot");

zoo.morningCallout();
zoo.feedAll("meat and fish");
zoo.showRoster();







/*function safeFeed(zoo, animalName, food) {
  try {
    const animal = zoo.findByName(animalName);
    if (!animal) {
      throw new Error("Animal not found in our records!"); // Manually trigger an error
    }
    animal.eat(food);
  } catch (error) {
    // This code runs ONLY if something above failed
    console.error(`⚠️ Operation Failed: ${error.message}`);
  } finally {
    console.log("Feed attempt completed."); // This runs no matter what
  }
}*/

//morningCallout()
//this.animals.forEach(a => a.speak());


/*class Animal {
    #health;
    #hunger;

    constructor(name, species, sound, health = 100) {
        this.name = name;
        this.species = species;
        this.sound = sound;
        this.#health = health;
        this.#hunger = 0;
    }

    get health() {
        return this.#health;
    }

    get hunger() {
        return this.#hunger;
    }

    speak() {
        console.log(`[${this.species}] ${this.name} says: ${this.sound}!`);
    }

    eat(food) {
        this.#hunger = Math.max(0, this.#hunger - 30);
        this.#health = Math.min(100, this.#health + 10);
        console.log(`${this.name} munches on ${food}. HP: ${this.#health}`);
    }
}


class Lion extends Animal {
    constructor(name) {
        super(name, "Lion", "ROARRRR", 120);
        this.mane = true;
        this.prideSize = 0;
    }

    speak() {
        console.log(`${this.name} opens its mighty jaws and ROARS, shaking the ground! - line 40`)
    }

    hunt(prey) {
        console.log(`${this.name} crouches low... and pounces on ${prey}!`);
    }
}


class Zoo {
    #name;
    #animals;

    constructor(name) {
        this.#name = name;
        this.#animals = [];
    }

    get name() {
        return this.#name;
    }

    get count() {
        return this.#animals.length;
    }
}


const zoo = new Zoo("Sunrise Safari Park");
Zoo.info();

const simba  = new Lion("Simba");
/*const pingu  = new Penguin("Pingu");
const polly  = new Parrot("Polly", "red");
const slither = new Snake("Slither", true);*/

//polly.learnPhrase("Polly wants a cracker!");
//polly.learnPhrase("Who's a pretty bird?");

//zoo.addAnimal(simba);
/*zoo.addAnimal(pingu);
zoo.addAnimal(polly);
zoo.addAnimal(slither);*/

/*simba.hunt("wildebeest");
simba.leadPride(7);
pingu.swim();
pingu.catchFish();
pingu.catchFish();
slither.coil();
slither.strike("zookeeper's boot");*/
