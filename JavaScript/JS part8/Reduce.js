// let nums = [1, 2, 3, 4];
// let finalVal = nums.reduce((res, el) => res+el);
// console.log(finalVal);


//finding maximum in an array
let arr = [1, 4, 2, 5, 6, 7, 2, 9, 11, 2];
// let max = -1;
// for (let i=0; i<arr.length; i++) {
//     if (max < arr[i]) {
//         max = arr[i];
//     }
// }
// console.log(max);

//Using Reduce method finding max in an array

let max = arr.reduce((max, el) => {
    if (max < el) {
        return el;
    } else {
        return max;
    }
});

console.log(max);