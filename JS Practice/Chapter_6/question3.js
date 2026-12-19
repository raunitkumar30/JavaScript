//Sum all numbers using rest parameter

function sum(...val){
    let total=0;
    for(let i=0;i<val.length;i++){
        total+=val[i];
    }
    console.log(total);
}

sum(1,2,3,4,5); // Output: 15