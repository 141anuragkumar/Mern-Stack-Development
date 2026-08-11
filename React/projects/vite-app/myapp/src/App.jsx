import Self from "./self";
function App(){
    return (
        <Self/> //aga yahan per aur bhi element add kerna chahte hai to javaScript error throw karega yaha per sirf hum ek hi element rakh sakte hai lekin esko possible ker sakte hai
                    //<div></div> ko use karke ab eske andar hum kiitne bhi chahe utne element use ker sakte hai , aur eske alawa hum <> -- <> blang tag bhi use ker sakgt hai aur jitne chahe utne element use ker sakte hai
    );
}
export default App;