// ⭐array destructuring ks use array ke element ko extract karke variable banane ke lea   ⭐12/06/26 09:24pm,gaon
// use hota hai

// ⭐array destructuring ko use karte hi keo hai ?
// Ans = noral tarike se array ke element ko variable banane me bahut hi jata time aur line of code likhna padta tha 
        // destructuring ki mada se ye kam time me aur kam line of code me ye possible hai, eslea esko use karte hai 

    // Exp - -------------------traditional way-----------------------
            // const person = ["Anurag",21,"greater noida"];
            // const name = person[0];
            // const age = person[1];
            // const location = person[2];                                    // total - 6 line

            // console.log(name); //Anurag
            // console.log(age); //21

            // --------------------Modern way-------------------------
            // const person = ["Anurag",21,"greater noida"];
            // const [name,age,location] = person; //array destructuring
            // console.log(name); //Anurag                                   // total - 4 line
            // console.log(age); //21



// --------------------------------------------sub topics of destructuring ---------------------------------------------------

// -------------------------------skipping element------------------------------ 
// esme hum array ke ander kuch element ko hum skip ker dete hai 
// Exp - 
            // const [first,,third]= [10,20,60];
            // console.log(first);
            // console.log(third);


// -------------------------------default value------------------------------
// Exp -    
            // const [x=10,y=20] = [1]
            // console.log(x);
            // console.log(y);

// -------------------------------Rest operator(...)------------------------------  
// Exp -
            // const [head,...tail] = [0,1,2,3,4,5];
            // console.log(head); //0
            // console.log(tail); //[1,2,3,4,5];


// -------------------------------Swap variable----------------------------------
// Exp -
            // let a = 1,b = 5;
            // [a,b] = [b,a];
            // console.log(a); //5
            // console.log(b); //1

// -------------------------------Nested array destructuring---------------------- 
// Exp -
            // const [[a,b],c] = [[2,4],6];
            // console.log(a);
            // console.log(b);
            // console.log(c);
// -------------------------------function return value--------------------------- 
// Exp -
            // function getcoords(){
            //     return [28.7041,77.1025];
            // }
            // const[lat, lng] = getcoords();
            // console.log(lat);
            // console.log(lng);
