let names = ["tony", "bruce", "peter", "steve", "xyz", "abc"];
// let winner = names[0];
// let runnerrup = names[1];
// let secondRunnerup = names[2];

let [winner, runnerup, secondRunnerup, ...others] = names;



// Destructuring Objects
const student = {
    name: "harish",
    age: "19",
    class: "12",
    subjects: ["English", "Nepali", "Sanskrit", "Hindi"],
    username: "harish@123",
    password: "abcd",
};

let { username: user, password, city = "Mahendranagar" } = student;