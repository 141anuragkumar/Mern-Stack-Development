// ⭐ ek array me saare value(parameter) ko inter ker dena
// Exp :- function student(stu1,stu2) 
// yaha per defined hota the stu1 and stu2  lekin rest paramete se user kitne bhi parameter pass ker sakta hai

// ⭐ denoted with (...) 
// ---------------------------------------------------------------------------------------------------------------------------
// implementation of rest parameter
// function sum(...numbers){
//     console.log(numbers) //yeh array ke form me print karega jitne bhi number pass karenge
// }
// sum(1,2,3,4,5)

// =============================================================================================
// Exp 2:- Purana tarika 
// function buyfruit(fruit1,fruit2){
//     return `${fruit1} ${fruit2}`
// }
// console.log(buyfruit("apple","banana","grapes","pineappl"))
            // ------------------------------------------
// new inplementation with rest parameter 👍
// function buyfruit(...fruits){
//     console.log(fruits) //yeh array ke form me print karega jitne bhi fruit pass karenge
// }
// buyfruit("apple","banana","grapes","pineappl") //eame sab ko show karega

            //--------------------------------------------
// dono ek saath 
// function orderfood(customerName,...items){
//     console.log(customerName + " ne order kea");
//     items.forEach(item => console.log("-> " + item))
// }
// orderfood("Anurag","pizza","Manchurian","Limca Can")

// 
// --------------------with rest parameter----------------- 
