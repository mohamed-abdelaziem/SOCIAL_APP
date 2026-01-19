import React, { useState } from "react";
import style from "./CreatePost.module.css";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

export default function CreatePost({getPosts}) {
  const [isShow, setIsShow] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const addPostForm = useForm({
    defaultValues: {
      body: "",
      image: "",
    },
    mode: "onTouched",
  });

  // https://linked-posts.routemisr.com/posts

 async function handleAddPost(myData) {
    const imageName = myData?.image[0]?.name;
    if(imageName == undefined || myData.body.length < 2){
      console.log('invalid form');
      return;
    }else {
      const myObj = new FormData();
      myObj.append('body',myData.body);
      myObj.append('image',myData.image[0]);
      setisLoading(true);
      try{
        let response = await axios.post('https://linked-posts.routemisr.com/posts' , myObj , {
          headers : {
          token : localStorage.getItem('userToken') || ''
          }
        });

        if(response.data.message == 'success'){
          setisLoading(false);
          setIsShow(false);
          addPostForm.setValue('body',"");
          addPostForm.setValue('image',"");
          toast.success('The Post Added Successfully');
          console.log(response)
        }else{
          toast.error('Please Try Again');
        }

      }catch(err){
        addPostForm.setValue('body',"");
        addPostForm.setValue('image',"");
        toast.error(err.message);
        setisLoading(false);
        console.log(err)
      }



    }





  }

  return (
    <>
      <div className="bg-gray-100 px-2 py-4 rounded-2xl my-5 lg:w-1/2 mx-auto flex items-center">
        <input
          onClick={() => setIsShow(true)}
          type="text"
          className="border border-blue-500 block w-full rounded-2xl bg-white text-[15px] ring:border-0 focus:border"
          placeholder="What Do You Think ?"
        />

        {isShow && (
          <div className="fixed inset-0 bg-black/30 z-10000 flex items-center justify-center h-screen">
            <div className="bg-white py-3 rounded w-[80%] lg:w-[50%]">
              <div className="p-3 border-b-2 border-gray-200 flex items-center justify-between">
                <h1 className=" text-blue-500 text-xl font-semibold">
                  Add Post
                </h1>
                <i
                  className="fas fa-close mb-0 cursor-pointer text-gray-400"
                  onClick={() => setIsShow(false)}></i>
              </div>

              <form
                onSubmit={addPostForm.handleSubmit(handleAddPost)}
                className="p-3 space-y-4">
                <div className="space-y-2">
                  <label htmlFor="body" className="block">
                    Post body :
                  </label>
                  <textarea
                    {...addPostForm.register("body", {
                      minLength: {
                        value: 2,
                        message: "Body Of Post must be at least 2 chars",
                      },
                    })}

                    id="body"
                    className={`border border-blue-500 rounded block w-full resize-none "`}></textarea>

                  {addPostForm.formState.errors.body ? (
                    <div
                      className="p-4 my-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
                      role="alert">
                      <span className="font-medium">
                        {addPostForm.formState.errors.body.message}
                      </span>
                    </div>
                  ) : (
                    ""
                  )}


                </div>

                <div className="space-y-2">
                  <label htmlFor="postImage" className="block">
                    Post Image :
                  </label>
                  <input
                    {...addPostForm.register("image")}
                    id="postImage"
                    type="file"
                    className={`border border-blue-500 rounded block w-full "`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading || !addPostForm.formState.isValid}
                  className={`${isLoading || !addPostForm.formState.isValid ? 'opacity-50' : 'opacity-100'} px-4 py-2 rounded text-white bg-blue-500 mt-4 cursor-pointer "`}>
                  {isLoading ? 'Loading...' : 'Add Post'}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
