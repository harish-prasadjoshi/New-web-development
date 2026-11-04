// create a function to find the min number in array
function getMin(nums) {
    let min = nums.reduce((min, el) => {
    if (min< el) {
        return min;
    } else {
        return el;
    }
});
return min;
}

let nums = [10, 20, 30, 40, 58, 23, 9 ];



console.log(getMin(nums));