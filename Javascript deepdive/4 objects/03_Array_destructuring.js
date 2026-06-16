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



// ================================================Top question==================================================================

// Que :- trace "mango" and "banana" from array and store in variable using array destructuring 
// const fruits = ["apple","mango","banana","grapes"];
// const [,,mango,banana,apple,,] = fruits;

// console.log(mango); //mango         
// console.log(banana); //banana 


// -------------------------------------------- 
// Que :- "default value" agar array main sirf ek element ho to b ka default 99 hona chaihea 
// const arr = [42];
// const [a,b=99] = arr;
// console.log(a); //42
// console.log(b); //99

// -------------------------------------------- 
// Que :- "rest" pahala element alag kero aur baki element ko alag array main store kero
// const arr = [1,2,3,4,5]; 
// const [first,...rest] = arr;
// console.log(first); //1
// console.log(rest); //[2,3,4,5]

//  -------------------------------------------- 
// Que :- "Swap" bina kisi third variable ke "x" aur "y" ke value swap kero
// let x =10,y=20;
// [x,y] = [y,x];
// console.log("X : ",x); //20
// console.log("Y : ",y); //10

//  -------------------------------------------- 
// Que :- "Nested Array" extract city and pin code
// data = ["Anurag",["Delhi",110001]];
// const [name,[city,pin]] = data;
// console.log("City : ",city) //delhi
// console.log("pin : ",pin) //110001