//⭐ synchronous and Asynchronous is the type of implementation of the compiler 

// Synchronous :- synchronous means contineously executing the code one by one and line by line (or we say line by line execution)
console.log("hello world");
console.log("hello world");
console.log("hello world");
console.log("hello world");

// matlb hum jitna bhi code likhte hai wah sab ek saath one by one execute ho jaata hai koe bhi delay dekhno ko nahi milta

// ----------------------------------------------------------------------------------------------------------------------------------- 

// Asynchronous :- Asynchronous code allow to execute next instruction immediately and doesn't block the flow 

console.log("hello world ")
setTimeout(() => {
    console.log("delayed")
},4000 );// conversion in 4 second in millisecond (4000 ms)

console.log("hii");
console.log("my self Anurag kumar");


// now here 16 line take few seconds to execute, lekin compiler wait nahi karega usko execute karne ka 
// ⭐ aage ke instruction nko execute karege aur 16 line ke instruction ko parallel execute kerta rahega.




// =============================================Questions=============================================== /
