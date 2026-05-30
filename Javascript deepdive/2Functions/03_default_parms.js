// ⭐ use for default parameter in function 
// function userLoginMessage(username = "User"){
//     return `${username} your are logged in`
// }
// console.log(userLoginMessage("Anurag"))//agar hum yaha per user name pass karte hai to wo print karega "Anurag your are logged in"

// --------------------Lekin-----------------

// default parameter ka use karenge to agar user name pass nahi karega to wo default parameter ko use karega aur print karega "User your are logged in"
// console.log(userLoginMessage())


// ==========================================================================================================================================================

// Que :- 2

function studentDetail(name ="Unknown",age = 21,city = "delhi"){
    return `${name} | ${age} | ${city}`
}
// console.log(studentDetail("Anurag",25,"Noida"))

// ------------------------OR-------------------------
console.log(studentDetail())  //ab yeh default value le lega aur print karega "Unknown | 21 | delhi"