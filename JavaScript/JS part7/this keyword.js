const student = {
    name: "harish",
    eng: 23,
    math: 55,
    cs: 88,
    phy: 67,
    getAvg() {
        let avg = (this.eng + this.math + this.cs + this.phy) / 4;
        console.log(`${this.name} got avg marks = ${avg}`);
    }

}

console.log(student.getAvg());