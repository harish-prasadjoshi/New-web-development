// function PersonMaker(name, age) {
//     const person = {
//         name: name,
//         age: age,
//         talk() {
//             console.log(`Hi, my name is ${this.name}`);
//         },
//     };

//     return person;
// }


//Constructors - doesn't return anything & start with a capital letter
// function Person(name, age) {
//     this.name = name;
//     this.age = age;
//     console.log(this);
// }

// Person.prototype.talk = function () {
//     console.log(`Hi, my name is ${this.name}`);
// };


class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    talk() {
        console.log(`Hi, my name is ${this.name}`);
    }

}


let p1 = new Person("John", 30);
let p2 = new Person("Jane", 25);
