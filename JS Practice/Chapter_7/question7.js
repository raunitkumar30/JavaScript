//7. Sort array of ages in ascending order

let ages = [25, 30, 18, 45, 22];
let sortedAges = ages.sort(function(a, b) {
    return a - b;
});

console.log(sortedAges); // Output: [18, 22, 25, 30, 45]