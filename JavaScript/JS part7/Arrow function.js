const sum = (a, b) => {
    console.log(a+b);
}
console.log(sum(5,5));

const cube = (n) => {
    return n*n*n;
}
console.log(cube(4));

const pow =(a,b) => {
    return a**b;
}
console.log(pow(2,4));

//implicit return
const mul = (a,b) => (
    a*b
);
console.log(mul(2,19));