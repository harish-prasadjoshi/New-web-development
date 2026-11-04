let day = "3";
switch (day) {
        case "1" :
        console.log("Sunday");
        break;
        case "2" :
        console.log("Monday");
        break;
        case "3" :
        console.log("Tuesday");
        break;
        case "4" :
        console.log("Wednesday");
        break;
        case "5" :
        console.log("Thursday");
        break;
        case "6" :
        console.log("Friday");
        break;
        case "7" :
        console.log("Saturday");
        break;
        default :
        console.log("Wrong day!");

}


//alert & Prompt
alert("something is wrong!");


console.log("this is a simple log");
console.error("this is an error msg");
console.warn("this is a warning msg");


let fristName = prompt("Enter your first name:");
let lastName = prompt("Enter your last name:");
let msg = "Welcome"+" "+ fristName +" " + lastName +"!";
alert(msg);