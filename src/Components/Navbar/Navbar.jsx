import React, { useContext, useState } from 'react'
import style from "./Navbar.module.css";
import { Link, useNavigate } from 'react-router-dom';
import react from "../../assets/react.svg";
import { userAuthContext } from '../../context/UserAuthContext';
import defaultImage from "../../assets/images/default-profile.png";
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';




export default function Navbar() {
const {userAuth , setUserAuth} = useContext(userAuthContext);
const [userData , setUserData] = useState({})
const navigate = useNavigate();
function signOut() {
localStorage.removeItem('userToken');
setUserAuth(null);
navigate('/login');
}

  function getUserData(){
      return axios.get(`https://linked-posts.routemisr.com/users/profile-data`,{
        headers : {
          token : localStorage.getItem('userToken')  || ''
        }
      })
    }
  
    const {data , isLoading , error , isError} = useQuery({
      queryKey : ['getUserData'],
      queryFn : getUserData,
      select : (data)=> data?.data?.user
    })
  
  console.log("Data From Navbar " , data)
    
  
  
  return (
   <>
   
   
   

<nav className="bg-slate-200 fixed w-full z-20 top-0 start-0 border-b border-default">
  <div className="w-[90%] md:w-[80%] flex flex-wrap items-center justify-between mx-auto py-4">
  <Link to={'/'} className="flex items-center space-x-3 rtl:space-x-reverse">
      <span className="self-center text-[25px] md:text-3xl text-blue-700 font-semibold whitespace-nowrap">Social App</span>
  </Link>
  <div className="flex items-center gap-4 md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
     {userAuth != null ? <> <button type="button" className="border border-gray-300 cursor-pointer flex text-sm bg-neutral-primary rounded-full md:me-0 focus:ring-4 focus:ring-neutral-tertiary" id="user-menu-button" aria-expanded="false" data-dropdown-toggle="user-dropdown" data-dropdown-placement="bottom">
        <span className="sr-only">Open user menu</span>
        <img className="size-12.5 rounded-full" src={data?.photo?.includes('undefined') ? defaultImage : data?.photo} alt="user photo"/>
      </button>
    
      <div className="z-50 hidden bg-gray-300 border border-default-medium rounded-base shadow-lg min-w-44" id="user-dropdown">
        <div className="px-4 py-3 text-sm border-b border-default">
          <span className="block text-heading font-medium">{data?.name}</span>
          <span className="block text-body truncate">{data?.email}</span>
        </div>
        <ul className="p-2 text-sm text-body font-medium" aria-labelledby="user-menu-button">
               <li>
            <Link to={'/'} className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Home</Link>
          </li>
          <li>
            <Link to={'/profile'} className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded">Profile</Link>
          </li>

          <li>
            <span onClick={()=>signOut()}  className="inline-flex   items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded cursor-pointer">Sign Out</span>
          </li>
        </ul>
      </div></> :  <ul className='flex items-center gap-4 list-unstyled'>
     
      <li>
      <Link to={'/login'} className='text-[15px]  text-black hover:text-blue-500 duration-500 transition-all'>Login</Link>
      </li>
    
     <li>
       <Link to={'/register'} className='text-[15px] text-black hover:text-blue-500 duration-500 transition-all'>Register</Link>
      </li>
      </ul>
 }

  



  </div>
  </div>
</nav>

   
   
   
   </>
  );
}
