function sum(a,b) {
    return a+b;
}

// console.log(sum(3,4));
console.log(sum(sum(3,4),3));


function isAdult(age) {
    if(age >= 18) {
        return "adult";
    } else {
        return "not adult";
    }
}

console.log(isAdult(14));