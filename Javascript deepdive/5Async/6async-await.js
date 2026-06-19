// main  motive of the async/await is the simple  execution of the asynchronous programming 
// syntax- 
// async function myWeatherData(){...};

// Exp :- find weather data using asic/await

function api(){
    return new Promise((resolve,reject) => {
        setTImeout(() => {
            console.log("weather data");
            resolve("Success");
        },2000);
    });
} 

async function getWeatherData(){
    await api(); 
}