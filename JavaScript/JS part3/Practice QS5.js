let month = ["january", "july", "march", "august"];
// month.splice(0,2, "july", "june");
month.splice(0,1);
month.splice(1,0, "june");
console.log(month);


let lang = ["c", "c++", "html", "javascript", "python", "java", "c#", "sql"];
console.log(lang.reverse().indexOf("javascript"));