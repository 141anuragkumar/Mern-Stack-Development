// ⭐why we need Object de-structure :- mann lo hamare pass babut saara data hai per humme kuch data hi extract kerna hai
// to es case me hum sabko ek saath nahi extract kerva sakte to usko karne ke kea hum Object de-structure ka use akrte hai


// ⭐ usually it is used for extrscting selective element element from objects 


const student = {
    name : "Anurag kuamr",
    age : 21,
    location : "greater noida",
    mobile : 7355600000,
    email : "ak@gmail.com",
}
const {name,age} = student; //object destructuring
console.log(name,age);
            // or 
console.log(age);