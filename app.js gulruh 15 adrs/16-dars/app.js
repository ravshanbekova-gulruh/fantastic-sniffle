// 

// function countPositives(nums) {
//     let count = 0;
//     for (key of nums) {
//         if (key > 0) {
//         count = count +1
//         }
//     }
//     return count;
// }

// console.log(countPositives([1, -5, 3, 5, 6, 8, -10, 5])); 


// function countPositives(nums) {
//     let count = 0;
//     for (key of nums) {
//         if (key > 0) {
//         count = count +key
//         }
//     }
//     return count;
// }


function countPositives(nums){
    let sumOfPositive = 0;
    let countOfNegative = 0;

    for (key of nums) {
        if (key > 0) {
        sumOfPositive = sumOfPositive + key
        } else if (key < 0) {
            countOfNegative = countOfNegative + 1 }

            return [sumOfPositive, countOfNegative]
