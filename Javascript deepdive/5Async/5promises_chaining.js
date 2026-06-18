// what is this :- jub ek promises ke result se dusre async kaam kerna ho to multiple .then() ko ek ke
// baad ek .then() functio ko multiple time use karte hai --"Esko chainning"-- kahate hai.
// yaha per .then() apne se pahale walle ke .then() ke output value ko input leta hai 

  
function asyncfunc1(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("some data 1");
            resolve("success");
        },2000);
    });
}
function asyncfunc2(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("some data 1");
            resolve("success");
        },3000);
    });
}
console.log("fetching detai1...");
asyncfunc1().then((res) => {
    console.log("fetching daata2....");
    asyncfunc2().then((res) => {});
});


// ⭐why we use  =  real life me hum jaise kisi website me login karne ke lea userid -> fir password -> loggedin -> dasshboard -> cart -> checkout -> payment
// ek ki detail dusra use ker rha hai ----"yaa per esko chainning"---- hua
// agar callback se karte to nested/callback hell ban jaata  -- lekin chainning se code siddha hai.aur agar error 
// throw kerta hai to use .catch handle ker leta hai.

// REAL LIFE EXAMPLE :- 
// - login flow
// - e-commerce
// - image upload 
// - social media app 

