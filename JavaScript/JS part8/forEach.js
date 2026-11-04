// let arr = [1, 2, 3, 4, 5];

// arr.forEach((el) => {
//     console.log(el);
// });
// arr.forEach(function(el) {
//     console.log(el);
// });

// // let print = function print(el) {
// //     console.log(el);
// // };

// // console.log(arr.forEach(print));


let arr = [ {
    name: "Harish",
    marks: 98
},
{
    name: "Renuka",
    marks: 93
},
{
    name: "Janbi",
    marks: 90
}
];

arr.forEach(student => {
    console.log(student.marks);
    
});