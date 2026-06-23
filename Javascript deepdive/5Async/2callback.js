// callback is used in the function as an arguments 

// function sum(a,b){
//     console.log(a+b);
// }
// function calculator(a,b,sumCallback){
//     sumCallback(a,b);
// }
// calculator(5,5,sum)  //here sum us as a callback function because we are passing it as an argument in the calculator function

// why important callback function
// ⭐"asynchronous code" handlel kerna (bina ruke code ko execute kerna time kating code ko parallel execute kerna)
// ⭐"code reusability(ek function ko dusre callback function ke saath use ker sakte ho , har baar naya logic likhen ki zarurat nahi hai)
// ⭐"Event handeling" control ko hum apne hisaab se handle ker sakte hai 
// ⭐"Calling Real world API" api calling ke time per bahut helpful hai

// kuch cheezo ko delay hi dikhana hota hai ause fast nahi ker sakta to use ke lea hai in function ka use akrte hai unme se ek hai hai "setTimeout"
setTimeout = 
console.log("form submitted succesfully");
setTimeout(() => {
    console.log("proceed to next");
},3000) 