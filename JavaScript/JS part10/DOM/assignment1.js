// Mouseout Event
let heading = document.querySelector("#heading");

heading.addEventListener("mouseout", function () {
    console.log("Mouse left the heading.");
});


// Keypress Event
let inputBox = document.querySelector("#inputBox");

inputBox.addEventListener("keypress", function (event) {
    console.log("Key Pressed:", event.key);
});


// Scroll Event
window.addEventListener("scroll", function () {
    console.log("Page is scrolling...");
});


// Load Event
window.addEventListener("load", function () {
    console.log("Page loaded successfully.");
});