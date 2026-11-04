function multipleGreet(func, count) { //higher order function
    for(let i=1; i<=count; i++) {
        func();
    }
}

let greet = function() {
    console.log("hello")
}

console.log(multipleGreet(greet, 100));

