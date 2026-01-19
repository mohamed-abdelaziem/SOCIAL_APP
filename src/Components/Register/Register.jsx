import React, { useState } from "react";
import style from "./Register.module.css";
import { useForm } from "react-hook-form";
import { date, z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { baseUrl } from './../../Base/baseUrl';
import { useNavigate } from 'react-router-dom';


export default function Register() {
const [LoadingState,setLoadingState] = useState(false);
const [errorState , setErrorState] = useState(null);
const navigate = useNavigate();
const scheme = z.object({
name : z.string().min(5 , 'name must be at least 5 chars'),
email : z.email('Please Enter Valid Email'),
password : z.string('please enter your password').regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,`
- At least one uppercase letter (A–Z) <br/>
- At least one lowercase letter (a–z) <br/>
- At least one digit (0–9) <br/>
- At least one special character from this set: # ? ! @ $ % ^ & * - <br/>
- Minimum length 8 characters (can be longer) <br/>
  `),
rePassword : z.string(),
dateOfBirth : z.string('please enter your date').regex(/^\d{4}-\d{2}-\d{2}$/).refine((date)=>{
const userDate = new Date(date);
const today = new Date();
const age = today.getFullYear() - userDate.getFullYear();
return age >=13
},{ error : 'the age should be not less than 13 years old'}),
gender : z.enum(['male','female'] , 'please enter male or female')
}).refine((data)=>{
const password = data.password;
const rePassword = data.rePassword;
return password === rePassword;
},{path:['rePassword'] , message : 'password and rePassword must be match'})


const registerForm = useForm({
defaultValues : {
name : "",
email : "" ,
password : "",
rePassword : "",
dateOfBirth : "",
gender : ""
},

resolver : zodResolver(scheme),

});


const {handleSubmit , formState , register} = registerForm;


async function handleRegisterForm(myForm){
setLoadingState(true);
const myBaseUrl = baseUrl.baseUrl;
try {
if(myForm){
const res = await axios.post(`${myBaseUrl}/users/signup` , myForm);
if(res.statusText == 'Created'){
navigate('/login');
console.log('regitser success');
}
}

 throw new Error('Email Already Exist')

}catch(err){
setErrorState(err?.response?.data?.error);
setLoadingState(false);
}




}




  return (
    <div className="w-full md:w-[80%] mx-auto bg-gray-200 p-4 rounded">

{errorState == null ? '' :       <h1 className="p-4 my-2 text-2xl text-center text-fg-danger-strong rounded-base bg-danger-soft">{errorState}</h1>



}

      <h1 className="text-blue-600 text-4xl mb-4">Register Form</h1>

      <form onSubmit={handleSubmit(handleRegisterForm)}>
        {/* Name */}
        <div className="mb-5 ">
          <label className="block mb-2 ">Your Name</label>
          <input
           {...register('name')}
            type="text"
            className="w-full p-2 border rounded  border-gray-300"
          />
        

        {formState.errors.name && formState.touchedFields.name ?  
        
        <div className="p-4 my-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
         <span className="font-medium">The Name is Required</span>
           </div>

           :

           ""
      }


        </div>

        {/* Email */}
        <div className="mb-5">
          <label className="block mb-2">Your Email</label>
          <input
           {...register('email')}
            type="email"
            className="w-full p-2 border rounded  border-gray-300"
          />

             {formState.errors.email && formState.touchedFields.email ?  
        
        <div className="p-4 my-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
         <span className="font-medium">Please Enter Valid Email</span>
           </div>

           :

           ""
      }

          
        
        </div>

        {/* Password */}
        <div className="mb-5">
          <label className="block mb-2">Password</label>
          <input
           {...register('password')}
            type="password"
            className="w-full p-2 border rounded  border-gray-300"
          />
         
        </div>
        {/* RePassword */}
        <div className="mb-5">
          <label className="block mb-2">Confirm Password</label>
          <input
           {...register('rePassword')}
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

        {/* Date Of Birth */}
        <div className="mb-5">
          <label className="block mb-2">Date of Birth</label>
          <input
          {...register('dateOfBirth')}
            type="date"
            className="w-full p-2 border rounded  border-gray-300"
          />
         

       {formState.errors.dateOfBirth && formState.touchedFields.dateOfBirth ?  
        
        <div className="p-4 my-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
         <span className="font-medium">{formState.errors.dateOfBirth.message}</span>
           </div>

           :

           ""
      }


        </div>

        {/* Gender */}
        <div className="mb-5">
          <p className="mb-2">Gender</p>

          <label className="mr-4">
            <input
              {...register('gender')}
              type="radio"
              value="male"
              className="mr-1  border-gray-300"
            />
            Male
          </label>

          <label>
            <input
              {...register('gender')}
              type="radio"
              value="female"
              className="mr-1  border-gray-300"
            />
            Female
          </label>
       
        </div>

         {formState.errors.gender && formState.touchedFields.gender ?  
        
        <div className="p-4 my-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft" role="alert">
         <span className="font-medium">{formState.errors.gender.message}</span>
           </div>

           :

           ""
      }


        <button
          type="submit"
          disabled={!formState.isValid}
          className={`cursor-pointer ${LoadingState == true ? 'opacity-50' : ''}${!formState.isValid ? 'opacity-50' : ''} bg-blue-500 rounded-xl text-white px-4 py-2`}
        >
          {LoadingState == true ? 'Loading...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}
