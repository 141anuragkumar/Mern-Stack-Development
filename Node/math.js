function add(a, b){
    return a + b;
}

function sub(a,b){ // suppose i have another function
    return a - b;
}

// module.exports = add; //it can export this module to another file where need to access this
        //  or 
        // we can use this method ⬇️
// module.exports = { //this is default method to export 
//     add,
//     sub,
// };

// ----

// ⭐Another wayt to export using objects
