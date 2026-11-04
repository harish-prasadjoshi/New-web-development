let input = document.querySelector("#name");
let heading = document.querySelector("h2");

input.addEventListener("input", function () {

    let filteredName = "";

    for (let i = 0; i < input.value.length; i++) {

        let ch = input.value[i];

        if (
            (ch >= "A" && ch <= "Z") ||
            (ch >= "a" && ch <= "z") ||
            ch === " "
        ) {
            filteredName += ch;
        }
    }

    heading.innerText = "Your Name: " + filteredName;
});