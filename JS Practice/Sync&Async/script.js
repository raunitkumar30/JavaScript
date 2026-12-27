//callback
// function kuchhDerBaadChalunga(fnc) {
//     setTimeout(fnc, Math.floor(Math.random() * 20) * 1000);
// }
// kuchhDerBaadChalunga(function () {
//     console.log("hey");
// });


// aap ek promise banaate ho jo ki do states mein se ek state me jaa sakta hai and wo yaa to
// resolve hoga ya to reject hoga ab wo kya hoga ye to waqt bataayega par humein dono ke litye
// code likhna padta hai

let pr = new Promise(function (res, rej) {
    setTimeout(() => {
        let rn = Math.floor(Math.random() * 10);
        if (rn > 5) res("resolved with" + rn);
        else rej("rejected with" + rn);
    }, 1000);
});


//handle promise using then and catch
// pr.then(function (val) {
//     console.log(val);
// }).catch(function (val) {
//     console.log(val);
// });


//handle promise using async await
async function abcd() {
    try {
        let val = await pr;
        console.log(val);
    } catch (err) {
        console.log(err);
    }
}

abcd();