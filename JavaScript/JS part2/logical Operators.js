//Logical Operators AND
let marks = 90;

if(marks >=32 && marks >= 80) {
    console.log("Pass");
    console.log("Grade: A+");
}


//Logical Operators OR
let marks1 = 75;

if(marks1 >=32 || marks1 >= 80) {
    console.log("Pass");
    console.log("Grade: A+");
}

//Logical Operators NOT
let marks2 = 15;

if(!marks2 < 32) {
    console.log("Pass");
    console.log("Grade: A+");
}


// combining all logical operators AND, OR, and NOT
let marks3 = 75;

if ((marks3 > 32 && marks3 <= 80) || !false) {
    console.log("Pass");
}

