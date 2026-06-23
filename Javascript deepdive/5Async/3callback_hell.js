// -----------------------------------------------------Callback hell--------------------------------------------------------


// ⭐ callback hell ek problem hai nested ka jub hum nested loop ka use karete to ye problem throw kert hai jise hum 
// jisse hum callback hell kahate hai (17/06/2006,01:49Pm,gawn)

// NESTED CALLBACK - EK callback ke andar multiple callback ko hi callback hell 

// Exp :- hame (data 1,2,3,4,5) ek ek karke print kervana hai 2 second ke delay ke saath 
function getData(dataId,getNextData){

    setTimeout(() => {
        console.log("data",dataId);
        if(getNextData){
            getNextData();
        }
    } ,2000)
}

// callback hell
getData(1,() => {
    console.log("fetchning data 2...");
    getData(2, () => {
        console.log("fetchning data 3...");
        getData(3, () => {
            console.log("fetchning data 4...");
            getData(4, () => {
                console.log("fetchning data 5...");
                getData(5, () => {
                    console.log("Successfully completed");

                });
            });

        });

    });
// });

// ⬆️  esko kahate hai nested callback 

// ⭐ callback hell ek problem hai hamare code ke andar
// jisko solve karne kea lea hum use karte hai "promises"

// ---------------------promises continue with next----------------- 
