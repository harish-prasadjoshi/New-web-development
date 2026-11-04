//for of loop
let fruits = ["mango", "apple", "banana", "orange", "litchi"];

for(fruit of fruits) {
    console.log(fruits) 
}

for(char of "helloworld!") {
    console.log(char);
}


//Nested  for of loop
let heroes = [["superman", "batman", "wonder woman"], ["spiderman", "ironman", "thor"]];

for(list of heroes) {
    for(hero of list) {
        console.log(hero);
    }
}