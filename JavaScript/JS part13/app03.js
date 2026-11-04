let url = "http://universities.hipolabs.com/search?name=";
let btn = document.querySelector("button");

btn.addEventListener("click", async () => {
    let country = document.querySelector("input").value;
    console.log(country);
    let colArr = await  getColleges(country);
    show(colArr);
})

function show(stateArr) {
    let list = document.querySelector("#list");
    list.innerText = "";
    for(state of stateArr) {
        console.log(state.name);

        let li = document.createElement("li");
        li.innerText = state.name;
        list.appendChild(li);
    }
}


async function getColleges(state) {
    try {
        let res = await axios.get(url + state);
        return res.data;
    } catch (e) {
        console.log("error :", e);
        return [];
    }
}
