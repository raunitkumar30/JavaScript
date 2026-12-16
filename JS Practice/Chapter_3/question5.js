// Print "Excellent", "Good", "Average", or "Fail" based on ranges

let marks = 82;

function validate(marks){
    if(marks<40 && marks>20){
        console.log("Fail")
    }
    else if(marks<60 && marks>40){
        console.log("Averagge")
    }
    else if(marks<80 && marks>60){
        console.log("Good")
    }
    else if(marks<=100 && marks>80){
        console.log("Excellent");
    }
}

validate(marks);
validate(55);