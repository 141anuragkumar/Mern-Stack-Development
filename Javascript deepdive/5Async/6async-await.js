// main  motive of the async/await is the simple  execution of the asynchronous programming 
// syntax- 
// async function myWeatherData(){...};

// Exp :- find weather data using asic/await

// function api(){
//     return new Promise((resolve,reject) => {
//         setTImeout(() => {
//             console.log("weather data");
//             resolve("Success");
//         },2000);
//     });
//  } 

// async function getWeatherData(){
//     await api(); 
// }

// -----------------------------------------------------------
// Que:- 2 second ke gap per data fetched kervao 

// function delay(ms){
//     return new Promise(resolve => setTimeout(resolve,ms));
// }
// async function fetchData(){
//     await delay(2000);
//     return "data fetched";
// }
// async function main(){
//     console.log("fetching...");
//     const result = await fetchData();
//     console.log(result)
// }
// main();

// ---------------------------------------------------------------------- 
// Que 2:- multiple  async call

function apiCall(name){
    return new Promise(resolve => 
        setTimeout(() => resolve(`${name} done `),2000)
    );
}
// sequential
async function sequential(){
    console.time("sequential");
    const a = await apiCall("API 1");
    const b = await apiCall("API 2");
    console.log(a,b);
    console.timeEnd("sequential")
}
// paralell 
async function parallel(){
    console.time("paralell");
    const [a,b] = await Promise.all([apiCall("ApI 1"),apiCall("API 2")]);
    console.log(a,b);
    console.timeEnd("paralell"); 
}
sequential(); 

parallel();