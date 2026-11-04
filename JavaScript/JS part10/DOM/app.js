let btns = document.querySelectorAll("button");

for (btn of btns) {
    // btn.onclick = sayHello;
    // btn.onmouseenter = function() {
    //     console.log("you entered a button");
    // };
    // console.dir(btn);
    btn.addEventListener("click", sayHello);
    btn.addEventListener("click", sayName);
}


function sayHello() {
    alert("Hello");
}

function sayName() {
    alert("Apna College");
}
