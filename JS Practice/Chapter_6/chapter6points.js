//pure and impure functions


//Pure Function (Predictable & Safe):
// • Only uses the inputs passed to it.
// • Never changes outside variables, arrays, or objects.

function double(num) {
  return num * 2;
}

double(5); // Always 10
double(5); // Still 10



// Impure Function (Changes Things or Unpredictable)
// • Uses or changes outside data, or uses things like Math.random() or the current time.

let count = 0;

function addOne() {
  count++; // Changes an outside variable
  return count;
}

addOne(); // 1
addOne(); // 2 (different result for the same call!)



// closures->ek func jo return kare ek aur function aur return hone wala function hamesa use karega parent function ke variables ko even agar parent function ka execution complete ho chuka ho

function abcd() {
  let a = 10;
  return function () {
    console.log(a);
  };
}


//lexial scoping->ek function ke andar defined variable sirf usi function ke andar accessible hote hai aur uske child functions me bhi accessible hote hai

function abcd(){
  let a = 10;
  function xyz(){
    let b = 20;
    console.log(a); // Accessible due to lexical scoping
    function def(){
      let c = 30;
      console.log(a); // Accessible due to lexical scoping
      console.log(b); // Accessible due to lexical scoping
      console.log(c); // Accessible due to lexical scoping  
    }
  }
}


