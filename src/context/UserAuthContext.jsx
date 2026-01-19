import { createContext, useEffect, useState } from "react";

export let userAuthContext = createContext();


export default function UserAuthContextProvider(props){
const [userAuth , setUserAuth] = useState(localStorage.getItem('userToken'));

    


return (
<userAuthContext.Provider value={{userAuth,setUserAuth}}>
{props.children}
</userAuthContext.Provider>
);


}



