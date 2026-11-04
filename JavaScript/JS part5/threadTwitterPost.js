// // const post = {
// //     username: "@harishjoshi",
// //     content: "This is my #firstPost",
// //     likes: 150,
// //     reposts: 5,
// //     tags: ["@deepakj", "@nitabhatta", "@manojrai"]
// // };
// // console.log(post);

// const obj = {
//     1: "a",
//     2: "b",
//     true: "c",
//     null: "d",
//     undefined: "e"
// };



const student = {
    name: "Harish",
    age: 21,
    marks: 94.4,
    city: "Delhi"
};
console.log(student);
student.city = "Mumbai";
console.log(student);  //console.log(student.city);
student.gender = "Male";
console.log(student);
student.marks = "A";
console.log(student);
delete student.marks;
console.log(student);
