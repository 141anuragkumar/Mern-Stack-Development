// objec ek data storage hai jaha per hum same type ke relaed data aur function ko 
// ek saath store karte hai "key value pair ki form main"


// eske data ko Access karne ke lea hum do method ka use karte hai 
// 1- dot notation 
    // exp - console.log(student.name);

// 2- bracket notation
    // exp - console.log(student['name']);


    // exp 1 :- stuent record 
    const smbl = Symbol("key51");
    let student = {

        name     : "Anurag",
        age      : 21,
        gmail    : "ak@gamil.com",
        phone    : 7355600000,
        city     : "greater noida",
        state    : "uttar pradesh",
        country  : "india",
        work_roll: "software developer",
        job_id   : 23665100,
        [smbl]   : "key41", //main thing

    }
// console.log(student)

// console.log("Employee name is : ",student.name) //dot notation

                        // or 

console.log("Employee name is : ",student["name"]) //bracket notation


// -----------------------------Adding new element in onjects---------------------------- 
// student.salary = 250000;
// console.log(student)


// ------------------------------use function in--------------------------- 

// student.hello = function(){
//     console.log(`hello Student,${this.name}`);
// }
// console.log(student.hello())

// student.hello = function(){
//     console.log(`hello student, ${this.work_roll}`)
// }
// console.log(student.hello());