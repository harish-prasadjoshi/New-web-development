// Create a button using JavaScript
let btn = document.createElement("button");

btn.innerText = "Click Me";

// Add button to the body
document.body.append(btn);

// Add event listener
btn.addEventListener("click", function () {
    btn.style.backgroundColor = "green";
});