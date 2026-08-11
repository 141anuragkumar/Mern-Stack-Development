// function Self(){
//     return(
//         <h1>
//             Try once to contain
//         </h1>
//     );
// }
// export default Self;

// ----------------------------------- 
// using function 

// function welcome(){
//     return (<h1>hello js</h1>)
// }
// 

// ------------------------------------
// using props / reusebility

function Reusebility({name}){
    return <h1> hello,{name}!</h1>;
}
function App(){
    return(
        <div>
            <reusebility name="Anurag"/>
            <reusebility name="kumar"/>
            <reusebility name="Awadh"/>
        </div>
    );
}
export default Reusebility;
