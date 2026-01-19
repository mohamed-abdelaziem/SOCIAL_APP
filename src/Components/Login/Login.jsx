import React, { useContext, useState } from 'react'
import style from "./Login.module.css";
import { useForm } from 'react-hook-form';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { baseUrl } from '../../Base/baseUrl';
import { useNavigate } from 'react-router-dom';
import { userAuthContext } from '../../context/UserAuthContext';



export default function Login() {
const {userAuth , setUserAuth} = useContext(userAuthContext);
const [loadingState , setLoadingState] = useState(false);
const [errorState , setErrorState] = useState(null);
const navigate = useNavigate();

const scheme = z.object({
email : z.string('please enter your email').email('please enter valid mail'),
password : z.string('please enter valid password').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
{
message : `
 كلمة المرور لازم تكون فيها: 
• حرف كبير واحد على الأقل (A–Z)
• حرف صغير واحد على الأقل (a–z)
• رقم واحد على الأقل (0–9) 
• رمز خاص واحد على الأقل (#?!@$%^&*-) 
• طول لا يقل عن 8 أحرف 
`
}
)})

const loginForm = useForm({
defaultValues : {
email : "",
password : ""
}
,
resolver : zodResolver(scheme)

});


const {handleSubmit , formState , register} = loginForm ;


async function handleLogin(Myform){
setLoadingState(true);
try{
if(Myform){
const response = await axios.post(`${baseUrl.baseUrl}/users/signin` , Myform);
if(response.data.message == 'success'){
localStorage.setItem('userToken',response.data.token);
setUserAuth(response.data.token);
setLoadingState(false);
navigate('/');
}


}
}catch(err){
setErrorState(err?.response?.data?.error);
console.log(err?.response?.data?.error);
setLoadingState(false);
}

}



  return (
   <>
   
       <div className="w-full md:w-[80%] mx-auto bg-gray-200 p-4 rounded">


        {errorState == null ? '' :       <h1 className="p-4 my-2 text-2xl text-center text-fg-danger-strong rounded-base bg-danger-soft">{errorState}</h1>

}


      <h1 className="text-blue-600 text-4xl mb-4">Login Form</h1>

      <form onSubmit={handleSubmit(handleLogin)}>
        {/* Name */}
        <div className="mb-5 ">
          <label className="block mb-2 ">Your Email</label>
          <input
            {...register('email')}
            type="email"
            className="w-full p-2 border rounded  border-gray-300"
          />
        

        
        
       {formState.errors.email && formState.touchedFields.email ? 
        <div className="p-4 my-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
         <span className="font-medium">{formState.errors.email.message}</span>
           </div>
           :
           ""
       }

  


        </div>



            {/* password */}
        <div className="mb-5 ">
          <label className="block mb-2 ">Your Password</label>
          <input
           {...register('password')}
            type="password"
            className="w-full p-2 border rounded  border-gray-300"
          />
        

        
        
       {formState.errors.password && formState.touchedFields.password ? 
        <div className="p-4 my-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
         <span className="font-medium">{formState.errors.password.message}</span>
           </div>
           :
           ""
       }

  


        </div>


         <button
          type="submit"
          disabled={loadingState}
          className={`cursor-pointer bg-blue-500 rounded-xl text-white px-4 py-2`}
        >
         
       {loadingState ? 'Loading.....' : 'Login'}

        </button>




        </form>
   
   </div>
   
   </>
  )
}
