//3. Map prices to include GST (18%)

let prices = [100, 200, 300, 400, 500];
let pricesWithGST = prices.map(function(price) {
    return price + (price * 0.18);
});
console.log(pricesWithGST); // Output: [118, 236, 354, 472, 590]