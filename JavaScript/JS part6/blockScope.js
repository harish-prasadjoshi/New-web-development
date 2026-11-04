{
    let a = 25;
    console.log(a); // 'a' is accessible here because it's inside the block
}
// console.log(a);  Error: 'a' is not defined outside the block (block scope)



for(let i=1; i<=5; i++) {
    console.log(i); // block scope
}

// console.log(i);  // outside of block scope

let age = 25;
if(age>=18) {
    let str = "adult";
    console.log(str);
} 

// console.log(str);    outside of block scope


