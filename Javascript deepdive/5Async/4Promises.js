// promises is for eventual completion of task.
// it is an object in js
// esko api call aur file read,timer ke result ko represent kaarne kea kea use kea jaata hai 
// it is the solution of callback hell problem 

// Syntax :- 
// let promise = new promise((resolve,reject) => {...})
// resolve and reject  is the two handeler 

// ⭐ "promise" is the object
// and it has 3 states 
// 1- pending 
// 2- fullfilled 
// 3- rejected 


// ⭐👍  esko use keo karte hai 
//  ➡️ pehle asunc code callback se handle hota tha jisse "callback hell" ban jaata tha ,[callback ke abndar callback] 
// promises se code clean,readable aur channing friendly ban jaata hai 


// Exp - 
    // let Promise = new Promise((resolve,reject) => {
    //     console.log("I am a promise"); 
    //     reject("Some error are occurred");
    // });

const getPromise = () => {
    return new Promise((resolve,reject) => {
        console.log("i am a promise");
        resolve("success");
    });
};

let promise = getPromise();
promise.then((res) => {
    console.log("promise fullfilled");
});

promise.catch((err) => {
    console.log("rejected",err);
});

// .then() = jub promises successful resolve hota hai(fullfilled),tab andar ka function chalta hai 
                // ek se  zayada .then() chain ker sakte ho

// .catch() = jub akhi bhi error aaaye ya fir promise reject ho,tab ye function chalta hai.