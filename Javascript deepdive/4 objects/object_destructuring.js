// ⭐why we need Object de-structure :- mann ko hamare pass babut saara data hai per humme kuch data hi extract kerna hai
// to es case me hum sabko eksaath nahi extract kerva sakte to usko karne ke kea hum Object de-structure use akrte hai


// ⭐ usually it is used for extrscting selecting element from objects 


const student = {
    name : "Anurag kuamr",
    age : 21,
    location : "greater noida",
    mobile : 7355600000,
    email : "ak@gmail.com",
}
// const {location : city} = student; //object destructuring
// console.log(city)

const {name,age} = student; //object destructuring


// console.log(name,age)

console.log(age)