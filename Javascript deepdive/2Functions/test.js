// Revise all questions (function,arrow function,default parameter,rest parameter)

// ==================================Easy============================
// var/let/const

// var name = "Anurag"
// console.log(name)

// let name = "Anurag"
// let age = 20
// age = 50
// console.log(age)

// const age = 20
// age = 50         //TypeError throug(reassign not possible)

// console.log(name)


// ==================================Medium Level==========================

{
    // var num = 10
}
// console.log(num) //no block scoped (eska matlab ye hai ki ye hai ki function ke andar aur bahar dono jagah per proper work karega  authentication week)

// {
//     let num = 10 //blocked scope(matlab ye sirf function ke ander hi print karega bahar nahi karega,authentication strong)
// }
// console.log(num) //ReferenceError error dega

// {
//     const pi = 3.14
// console.log(pi)  //ye bhi function ke andar hi work karega same as let
// }
// console.log(pi) //ReferenceError: pi is not defined



// =================================➡️Normal Function=====================
// Easy------------

// function intro(){
//     return "Anurag"
// }
// console.log(intro())


function Multi(a,b){
    return a*b;
}
console.log(multi(2,6))