// ⭐ ek array me saare value(parameter) ko inter ker dena
// Exp :- function student(stu1,stu2) 
// yaha per defined hota the stu1 and stu2  lekin rest paramete se user kitne bhi parameter pass ker sakta hai

// ⭐ denoted with (...) 
// ---------------------------------------------------------------------------------------------------------------------------
// implementation of rest parameter
function sum(...numbers){
    console.log(numbers) //yeh array ke form me print karega jitne bhi number pass karenge
}
sum(1,2,3,4,5)

// =============================================================================================
// Exp 2:-
// Without rest parameter
// function add(a,b,c){
//     return a+b+c
// }
// console.log(add(1,2,3)) //agar hum is function me 4th parameter pass karenge to wo ignore kar dega aur sirf 3 parameter ko add karega

// --------------------with rest parameter----------------- 
