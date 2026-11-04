for(let i=1; i<=5; i++) {
    console.log(i);
}


for(let a=5; a>=1; a--) {
    console.log(a);
}

//print all odd numbers(1 to 15)
for(let num=1; num<=15; num=num+2 ) {
    console.log(num);
}

//Print all even numbers(2 to 10)
for(let e=2; e<=10; e=e+2) {
    console.log(e);
}


// // Infinite loops
// for(let i=1; i>=0; i++) {
//     console.log(i);
// }

// for(let i=1; i<=5; i--) {
//     console.log(i);
// }

// for(let i=1; ; i++){
//     console.log(i);
// }


//Print the multiplication table for
for(let t=5; t<=50; t=t+5) {
    console.log(t);
}


let n = prompt("write your number");
n = parseInt(n);
for(let b=n; b<=n*10; b=b+n) {
    console.log(b);
}
