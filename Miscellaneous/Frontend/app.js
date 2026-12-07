function PersonMaker(name, age) {
    const person = {
        name: name,
        age: age,
        talk() {
            console.log(`Hi, my name is ${this.name}`);
        },
    };

    return person;
}

let p1 = PersonMaker("John", 30); //copy
let p2 = PersonMaker("Jane", 25); //copy
