import React, { useState } from 'react'
import style from "./ModelOfChangePhoto.module.css";
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function ModelOfChangePhoto() {
  let [photoName , setPhotoName] = useState(undefined);
  const[isLoading,setisLoading] = useState(false);
  const[isShow , setIsShow] = useState(false);
  const uploadPhotoForm = useForm({
    defaultValues : {
    photo : ""
    }
  });


  async function handleUploadPhoto(myValue){
     setPhotoName(myValue?.photo[0]?.name);
    if(!photoName){
      return;
    }else {
      setisLoading(true);
      const myData = new FormData();
      myData.append('photo',myValue.photo[0]);
      try{
        let response = await axios.put("https://linked-posts.routemisr.com/users/upload-photo" , myData , {
          headers : {
            token : localStorage.getItem('userToken') || ""
          }
        });
        if(response.data.message == 'success'){
          setIsShow(false);
          toast.success('Photo Uploaded Successfully');
          setisLoading(false);
        }

      }catch(err){
        toast.error(err);
        setisLoading(false);
      }


    }
  }


  return <>
<div>


         <button onClick={()=>setIsShow(true)} className="lg:w-fit w-full px-4 py-2 rounded text-white bg-blue-500 cursor-pointer block">
           Change Profile Photo
          </button>
            {isShow ? 
            
             <div className="fixed inset-0 bg-black/30 z-10000 flex items-center justify-center h-screen">
          <div className="bg-white py-3 rounded w-[80%] lg:w-[50%]">
            <div className="p-3 border-b-2 border-gray-200 flex items-center justify-between">
              <h1 className=" text-blue-500 text-xl font-semibold">
                Upload Profile Photo
              </h1>
              <i className="fas fa-close mb-0 cursor-pointer text-gray-400" onClick={()=>setIsShow(false)}></i>
            </div>

            <form onSubmit={uploadPhotoForm.handleSubmit(handleUploadPhoto)}  className="p-3 space-y-4">
              <div className="space-y-2">
                <label htmlFor="profilePhoto" className="block">
                  Profile Photo
                </label>
                <input
                {...uploadPhotoForm.register('photo')}
                  id="photo"
                  type="file"
                  className={`border border-blue-500 rounded block w-full "`}
                />
    

       


              </div>
            
              <button disabled={!uploadPhotoForm.formState.isValid || isLoading} type="submit" className={`${isLoading || !uploadPhotoForm.formState.isValid ? 'opacity-50' : 'opacity-100'} px-4 py-2 rounded text-white bg-blue-500 mt-4 !cursor-pointer"`}>
               {isLoading ? 'Loading....' : "Upload Profile Photo"}
              </button>



            </form>

          </div>

         
        </div> : ""
          
          }
</div>
  
  
  </>
}
