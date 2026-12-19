//4. Reduce salaries to calculate total payroll

let salaries = [50000, 60000, 70000, 80000, 90000];

let totalPayroll = salaries.reduce(function(total, salary) {
    return total + salary;
}, 0);

console.log(totalPayroll); // Output: 350000