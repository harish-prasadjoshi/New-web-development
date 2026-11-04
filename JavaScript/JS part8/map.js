// let num = [1, 2, 3, 4];
// let double = num.map(function(el) {
//     return el*2;
// });

// console.log(double);

let students = [ {
    name: "Harish",
    marks: 95
},
{
    name: "Nisha",
    marks: 90.5
},
{
    name: "Sujita",
    marks: 89.90
}
];

let gpa = students.map((el) => {
    return el.marks/10;
});