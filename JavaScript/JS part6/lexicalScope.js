function outerFunc() {
    let x = 5;
    let y = 6;
    function innerFunc() { //function scope
        console.log(x);
        console.log(y);
    }
    innerFunc();
}


console.log(outerFunc());