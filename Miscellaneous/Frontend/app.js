class Mammal {  //base class / parent class
    constructor() {
        this.type = "warm-blooded";
    }

    eat() {
        console.log("I am eating.");
    }
}

class Dog extends Mammal { //derived class / child class
    constructor(name) {
        super();
        this.name = name;
    }

    bark() {
        console.log("Wooff..");
    }

    eat() {
        console.log("dog is eating.");
    }
}

class Cat extends Mammal { //derived class / child class
    constructor(name) {
        super();
        this.name = name;
    }

    meow() {
        console.log("Meoww..");
    }
}
