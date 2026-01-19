import axios from "axios";
import { createContext, useContext } from "react";
import { baseUrl } from './../Base/baseUrl';
import { userAuthContext } from './UserAuthContext';
import { da } from "zod/locales";

export let PostsContext = createContext();

export default function PostsContextProvider(props) {
let {userAuth} = useContext(userAuthContext);

async function getAllPosts(){
return  axios.get(`${baseUrl.baseUrl}/posts`,{headers :{token : localStorage.getItem('userToken')}}).then(data=>data.data).catch((err)=>err);
}


return <PostsContext.Provider value={{getAllPosts}}>
{props.children}
</PostsContext.Provider>


}


