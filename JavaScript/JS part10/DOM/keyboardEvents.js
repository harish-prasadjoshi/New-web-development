// let btn = document.querySelector("button");

// btn.addEventListener("click", function(event) {
//     console.log(event);
//     console.log("button was clicked");
// });

// btn.addEventListener("dblclick", function(event) {
//     console.log(event);
//     console.log("button was clicked");
// });

let input = document.querySelector("input");

input.addEventListener("keydown", function (event) {
    console.log("code = " + event.code); //ArrowLeft(L), ArrowRight(R), ArrowUp(U), ArrowDown(D)
    if (event.code === "KeyU") {
        console.log("character moves up");
    } else   if (event.code === "KeyD") {
        console.log("character moves down");
    } else   if (event.code === "KeyL") {
        console.log("character moves left");
    } else   if (event.code === "KeyR") {
        console.log("character moves right");
    }
});

