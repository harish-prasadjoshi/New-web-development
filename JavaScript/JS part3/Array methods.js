//Array Methods
//1.indexOf
//2.includes
let primary = ["red", "yellow", "blue"];
primary.indexOf("yellow"); //1
primary.includes("red");   //true
primary.includes("green"); //false


//3. concat
//4.reverse
let primarys = ["red", "yellow", "blue"];
let secondary = ["orange", "green", "violet"];
primarys.concat(secondary);
let allColor = primarys.concat(secondary);
console.log(allColor);

let cars = ["audi", "bmw", "xuv", "maruti"];
cars.reverse();
console.log(cars);

//5. slice
let colors = ["red", "yellow", "blue", "orange", "pink", "white"];
colors.slice();     //['red', 'yellow', 'blue', 'orange', 'pink', 'white']
colors.slice(2);    //['blue', 'orange', 'pink', 'white']
colors.slice(2,3); //[blue]
colors.slice(-2);   //['pink', 'white']


//6. splice
let color = ["red", "yellow", "blue", "orange", "pink", "white"];
color.splice(4); //['pink','white']
color.splice(0,1); //['red']
color.splice(0,1, "black","grey"); //['yellow']
console.log(color);

//7.sort
let days = ["monday", "sunday", "wednesday", "tuesday"];
days.sort();
console.log(days);
let squares = [25, 16, 4, 49, 36, 9];
squares.sort();
console.log(squares); 