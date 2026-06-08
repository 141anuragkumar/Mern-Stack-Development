// ⭐ ek array me saare value(parameter) ko inter ker dena
// Exp :- function student(stu1,stu2) 
// yaha per defined hota the stu1 and stu2  lekin rest paramete se user kitne bhi parameter pass ker sakta hai

// ⭐ denoted with (...) 
// ---------------------------------------------------------------------------------------------------------------------------
// implementation of rest parameter
// function sum(...numbers){
//     console.log(numbers) //yeh array ke form me print karega jitne bhi number pass karo
// }
// sum(1,2,3,4,5)

// =============================================================================================
// Exp 2:- Purana tarika 
// function buyfruit(fruit1,fruit2){
//     return `${fruit1}, ${fruit2}`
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

//  ------------------------------------------------
// Que:-
// function studentResult(studentName,...marks){
//     console.log(studentName + " your marks is uploaded")
//     marks.forEach(mark => console.log(" - " + mark))
// }
// studentResult("Anurag kumar",["Python",65],["Java",86],["software Engineering",89],["c programming",78])

// ---------------------------------------------------
// Que:- Argument ko sum karo,chahe kitna bhi ho 

// function Add(...element){
//     console.log("Your total added number is ⬇️");
//     return element.reduce((total,n) => total + n,0);
// }
// console.log(Add(10,10,10));

// --------------------------------------------------
// Que :- pahala argument alag rakho aur baaki alag 
// function alag(alag,...others){
//     console.log("Alag hai tu : ",alag)
//     console.log("Others : ",others)
// }
// alag("Anurag","neena","palak","Swastik")

// ------------------------------------------------
// Que:- pahal 2 value skip kero baaki print kero 
// function slipped(a,b,...rest){
//     console.log("Skipped : ",a,b);
//     console.log("Rest :",rest)
// }
// skipped(5,8,7,6,9)

// -----------------------------------------------
// Que:- sabse bade number nikalo rest me se 
// function findmax(...maxs){
  
//     return Math.max(...maxs)
// }
// console.log(findmax(5,7,6,8,2,9))

myarr = [0,1,2,5,4,3]
myarr.unshift(5)
myarr.shift()
console.log(myarr)