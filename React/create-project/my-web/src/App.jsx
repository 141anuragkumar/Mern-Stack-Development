// import Hello from "./hello"

// function App() {
//   return (
//     <Hello/>
//   )
// }
 
// export default App
import Anurag from "./anurag"

function App(){
  let counter = 0;

  const addValue = () =>{
    console.log("Value addedd",Math.random())
  }

  return(
    <>
    <h1>Hello doston</h1>
    <h2>Kaise ho aap sabhi</h2>

    {/* buttons */}
    <button onClick={addValue}>Add friends {counter}</button>
    <br />
    <button>Remove friends</button>
    </>
  )
}

export default App