const URL = "https://api.thecatapi.com/v1/images/search?limit=10&breed_ids=beng&api_key=REPLACE_ME";
const factPara = document.querySelector("#fact");
const btn = document.querySelector("#btn");


// let promise = fetch(URL);
// console.log(promise);  //view data in console

//  make asynchronous function to catch appendFile/fetch api 
// const getFacts = async () => {
//     console.log("getting data...");
//     // let response = await fetch(URL); data ko fetch kea fetch() method ki help se 
//     console.log(response);//data hama JSON formate me aaya likin hum usse read nhi ker sakte ki kea hai   // to print in our html page
//     let data = await response.json(); //uske lea humne json() method ka use kea ye "JSON" code ko json() eski help se html page me lode karne me help kerta hai
//     factPara.innerText = data[0].images; //particuler data ko fetch kerna
// }; 
// btn.addEventListener("click",getFacts); fetch() ka button bna dena jisse data essly fetch ho jaaye backend se 



// ----------------------------------------------------------------------------------------
// same work done with prommis channing 
function getFacts(){
    fetch(URL)
    .then((response) => {
        return response.json();
    })
    .then((data) => {
    console.log(data)
factPara.innerText = data[0].J2PmlIizw;
});
}
btn.addEventListener("click",getFacts);