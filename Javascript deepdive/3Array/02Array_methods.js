myarr = [0,1,2,5,4,3]
// myarr.unshift(5) //unshift is used for adding element in front of array
// myarr.shift() //it is used for deleting unshift element
// myarr.include(5)

// console.log(myarr.includes(5)) //it help to know true or false (if the element is available then true otherwise false)

// console.log(myarr.indexOf(5)) //esko use karke hum undex value pta ker sakte hai array ki 

// const newArr = myarr.join()//"join"used to converson array into string
// console.log(myarr)
// console.log(typeof newArr) 

//======================================================================= 

// Que :- adding two Array 
// const fruits = ["grapes","banana","pears","pomegranet"];
// const junkfood = ["pizza","burger","noodle","desert"];

// fruits.push(junkfood)

// console.log(fruits) //yeh sirf do array ko sirf jod dega ["grapes","banana","pears","pomegranet",["pizza","burger","noodle","desert"]];

// -----------but i want to add without square bracket-----------

// const seprate_Box = fruits.concat(junkfood)
// console.log(seprate_Box) //ye "do alag alag array" ko ek me hi jod dega[1,2],[4,3] = [1,2,3,4]

// -----------ek ke andar multiple array ko ek saath-------------- [1,2,[3],[4,5],6,7] = [1,2,3,4,5,6,7]

// const numbers = [1,2,[3,4],[5],[6,7],8]
// console.log(numbers.flat(Infinity))

// ========================================================================= 

// kisi bhi Arrray object ko keys ke form me convert karne ke lea eska use ker asakte hai kiska output kuch esa hoga

// console.log(Array.from("Anurag"))
// output:- [ 'A', 'n', 'u', 'r', 'a', 'g' ]

// console.log(Array.isArray("Anurag")) //work like boolean (true/false)

// ⭐ important thing :- 
// console.log(Array.from({name : "Anurag"}))   // wrong way
// console.log(Array.from({length : 6})) // correct way



// =========================================================================
// ⭐ most important methods 
// Filter | map | reduce 

// ===================================Filter======================================== 
// 1- filter 
// const numbers = [1,2,3,4,5,6,7,8,9]

// const newNum = numbers.filter( (num) => {
//     return num >=5
// })
// console.log(newNum)

// ---------------------------Que 2-------------------- 

// book = [{title : 'book one',genre : 'science',publish : 2009 , edition : 2014},
// {title : 'book two',genre : 'history',publish : 1995 , edition : 2014},
// {title : 'book three',genre : 'history',publish : 1982 , edition : 2012},
// {title : 'book four',genre : 'science fiction',publish : 1999 , edition : 2017},
// ];

// let collection = book.filter ((bk) => bk.edition === 2014);
// collection = book.filter ((bk) => {
//     return bk.publish = 2000 && bk.edition === 2014 });

// console.log(collection)


// ===================================Map====================================== 
// Exp :-1 
// const myNumber = [1,2,3,4,5,6,7,8,9,10];

// newNumber = myNumber.map ((num) => {return num +  10})

// console.log(newNumber)
 
// ----------------------------------
// Exp:- 2 , conver into uppercase
//  const name = ["hello","hii","call","all"];

// upperCase = name.map((upper) => {return upper.toUpperCase()})

// console.log(upperCase)

// -------------------------------------
// Exp :- multiply array with 10 and add with 1 to every elememnt 

// const number = [1,2,3,4,5,6,7,8,9,10];

// newNumber = number.map ((num) => num *10)
// .map ((num) => num + 1)
// // also filter <50
// .filter ((num) => num > 50)

// console.log("Desired Answer : ",newNumber)
// newNumber = number.map((mapping) => mapping * 10)
// .map((mapping) => mapping + 1)

// console.log(newNumber)

// ----------------------repeat------------


// ======================================Reduce=============================== 

// const number = [1,2,3];

// newNumber = number.reduce(( accumulator,current) => accumulator + current,0)

// console.log(newNumber)

// --------------------------Revise Question------------------- 

// --------------------------------------------

// Exp :- Add element in shopping cart 

const shoppingcart= [

    {
        itemName : "Pant",
        price : 2000
    },
    {
        itemName : "Shirt",
        price : 900
    },
    {
        itemName : "Tshirt",
        price : 599
    },
]

const Totalprice = shoppingcart.reduce((acc, curr) => acc + curr.price,0);

console.log("pay :",Totalprice);

// ------------------------------Revise Question--------------------- 