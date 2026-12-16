//Sum of even numbers in an array using forEach

let nums = [10, 20, 30,5, 15, 25, 40];
let sum = 0;
nums.forEach((num) => {
 if(num % 2 === 0){
    sum += num;
 }
});
console.log(sum);