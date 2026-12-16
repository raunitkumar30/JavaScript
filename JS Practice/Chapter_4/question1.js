//Student grade logic:

function calGrade(marks) {
    if(marks < 40 && marks >= 0) {
        return "Fail";
    }
    else if(marks < 60 && marks >= 40) {
        return "Average";
    }
    else if(marks < 80 && marks >= 60) {
        return "Good";
    }
    else if(marks <= 100 && marks >= 80) {
        return "Excellent";
    }
    else {
        return "Invalid marks";
    }
}

console.log(calGrade(82)); // Excellent
console.log(calGrade(55)); // Average
console.log(calGrade(30)); // Fail
console.log(calGrade(95)); // Excellent