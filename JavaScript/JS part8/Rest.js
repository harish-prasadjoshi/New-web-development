// function sum(...args) { //arguments
//     for(let i=0; i<args.length; i++) {
//         console.log("you gave us:", args[i]);
//     }
// }

// console.log(sum(1));


// function sum(...args) {
//     return args.reduce((sum, el) => sum+el);
// }

// console.log(sum(1, 2, 3, 4, 5));


function min(msg, ...args) {
    console.log(msg);
    return args.reduce((min, el)=> {
        if(min>el) {
            return el;
        } else {
            return min;
        }
    });
}

console.log(min(12, 10, 3, 45, 10));

