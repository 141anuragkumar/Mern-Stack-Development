// to making fregment 
import React from "react";
import UserContext from "./userContext";
import { createContext } from "react";

const UserContextProvider = ({children})=>{

    const [user, setUser] = React.useState(null)//states

    return(
        <UserContext.Provider value={{user, setUser}}>
            {children}
        </UserContext.Provider>
    )
}

export default UserContextProvider