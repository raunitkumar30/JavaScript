//Age Checker
// Return "Kid", "Teen", "Adult", or "Senior"

let age= 25;

function ageChecker(age){
    if(age<13){
        console.log("Kid");
    }
    else if(age>=13 && age<20){
        console.log("Teen");
    }
    else if(age>=20 && age<60){
        console.log("Adult");
    }
    else if(age>=60){
        console.log("Senior");
    }
}

ageChecker(age);
ageChecker(10);
ageChecker(15);
ageChecker(65);