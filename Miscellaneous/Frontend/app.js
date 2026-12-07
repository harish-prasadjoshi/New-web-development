class Person {
    constructor(name, age) {
        console.log("Person class constructor");
        this.name = name;
        this.age = age;
    }
    talk() {
        console.log(`Hi, I am ${this.name}`);
    }
}

class Student extends Person {
    constructor(name, age, marks) {
        console.log("Student class constructor");
        super(name, age); // Call the parent class constructor
        this.marks = marks;
    }

}


class Teacher extends Person {
    constructor(name, age, subject) {
        super(name, age); // Call the parent class constructor
        this.subject = subject;
    }
}