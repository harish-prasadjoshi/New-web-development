// // let arr = [1, 2, 3, 4, 1, 0, 1, 2, 3, 4, 2, 5, -1];

// // console.log(Math.min(...arr));
// // arr.push(-5);
// // console.log(Math.min(...arr));


// // console.log(..."harishjoshi");


// //spread with array literals

// let arr = [1, 2, 3, 4, 5];
// let newArr = [...arr];
// console.log(newArr);

// let char = [... "hello"];
// console.log(char);

// let odd = [1, 3, 5, 7, 9];
// let even = [2, 4, 6, 8, 10];

// let nums = [...odd, ...even];
// console.log(nums);


// //Spread with object literals
const data = {
    email: "ironman@gmail.com",
    password: "abcd"
};
const dataCopy = {...data, id: 123, country: "Nepal"};
console.log(dataCopy);

let arr = [1, 2, 3, 4, 5];
let obj1 = {...arr}; 
console.log(obj1);
let obj2 = {..."hello"};
console.log(obj2);