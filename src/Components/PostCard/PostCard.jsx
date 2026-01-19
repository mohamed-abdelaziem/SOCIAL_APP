import React, { useEffect, useState } from "react";
import style from "./PostCard.module.css";
import defaultImage from "../../assets/images/default-profile.png";
import Comment from "./../Comment/Comment";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { QueryClient, useQuery, useQueryClient } from "@tanstack/react-query";


export default function PostCard({ post, isShowAll }) {
  const postId = post.id;
  const [isLoading, setisLoading] = useState(false);
  const [isUpdateLoading, setisUpdateLoading] = useState(false);
  const [comments, setcomments] = useState(post?.comments);
  const queryClient = useQueryClient();
  const[postModalIShow , setpostModalIShow] = useState(false);
  const[upadteModal , setupadteModal] = useState(false);


  function getPostComments(){
    return axios.get(`https://linked-posts.routemisr.com/posts/${post?._id}` , {
      headers : {
      token : localStorage.getItem('userToken') || ''
      }

    })
  }


  const getPostCommentsQuery = useQuery({
    queryKey : ['getPostComments'],
    queryFn : getPostComments
  })


  const updatePostForm = useForm({
    defaultValues : {
      body : "",
      image : ""
    },
    mode : 'onTouched'
  })

  async function updatePost(values){
    const imageName = values?.image[0]?.name;
    const imageObj = values?.image[0];
    const postBody = values?.body;   

    if(postBody?.length == 0  || imageName?.length ==0){
      console.log('Invalid Update Form');
      return;
    }else {
      setisUpdateLoading(true);
    try{
    const myData = new FormData();
    myData.append('body' , postBody);
    myData.append('image',imageObj);
    console.log(imageObj)
      let response = await axios.put(`https://linked-posts.routemisr.com/posts/${post?.id}` , myData , {
        headers : {
          token : localStorage.getItem('userToken') || ''
        }
      });


      if(response.data.message == "success"){
        setisUpdateLoading(false);
        updatePostForm.setValue('body',"");
        updatePostForm.setValue('image',"");
        toast.success('Post Update Successfully');
        console.log('post updated successfully' , response);
        queryClient.invalidateQueries({queryKey : ['getUserPosts']});
        queryClient.invalidateQueries({queryKey : ['getSinglePost']});
        setupadteModal(false);
      }else{
        toast.error('Something Error');
        setisUpdateLoading(false);
      }
    }catch(err){
      toast.error(err.message);
      setisUpdateLoading(false);
    }


    }



  }

  function handleUpdatePost(e){
    e.stopPropagation();
    setupadteModal(true);
  }


 async function handleDeletePost(postId){

  try{
  let response = await axios.delete(`https://linked-posts.routemisr.com/posts/${postId}` , {headers : {
  token : localStorage.getItem('userToken') || ''
  }});
   queryClient.invalidateQueries({queryKey : ['getUserPosts']});
  if(response?.data?.message == 'success'){
  toast.success('Post Deleted Successfully');  
  }else {
  toast.error('SomeThing Error');
  }



  }catch(err){
    toast.error(err.response.data.error)
  }




  }


  let {data:{user}} = queryClient.getQueryData(['getUserData']);
  const { register, handleSubmit, formState, getValues, trigger , setValue , watch } = useForm({
    defaultValues: {
      content: "",
    },

    mode: "onTouched",
  });

  async function addComment(commentValues) {
    setisLoading(true);
    if (commentValues?.content?.length < 2) {
      trigger("content");
      return "inValid";
    }

    try {
      let response = await axios.post(
        "https://linked-posts.routemisr.com/comments",
        { content: getValues("content"), post: postId },
        {
          headers: {
            token: localStorage.getItem("userToken") || "",
          },
        }
      );

      toast.success('Comment Added Success',{
        position : "top-right",
        duration : 2000,
      });
  

      setisLoading(false);
      setValue('content','');
      console.log('Response Of Add Comment ' , response.data);
      setcomments(response.data.comments);
     
      
    } catch (err) {
      setisLoading(false);
      toast.error(`Can't Add Comment Please Try Again`);
    }
  }

  return (
    <>
      <div className="bg-gray-200 w-full rounded-md">
        {/* start of post header */}
        
          <div className="flex justify-between items-center p-2 md:p-4">
            {/* top left side */}
            <div className="flex items-center gap-2">
              <img
                src={
                  post?.user?.photo.includes("undefined")
                    ? defaultImage
                    : post?.user?.photo
                }
                className="size-10 rounded-full"
                alt=""
              />
              <h4 className="text-[15px] md:text-[18px]">{post?.user?.name}</h4>
            </div>

            {/* top right side */}
            <div className="flex items-center gap-2">
              <p className="text-gray-600 text-xs">{post?.createdAt?.slice(0,10)}</p>
              {post?.user?._id == user?._id ? <div className="relative"><i className="fa-solid fa-ellipsis cursor-pointer" onClick={(e)=>{e.stopPropagation(); setpostModalIShow(!postModalIShow)}}></i>

                {postModalIShow &&<ul className="list-none absolute -left-10 bg-gray-300 p-3 rounded space-y-3">
                  <li onClick={handleUpdatePost} className="hover:text-blue-500  cursor-pointer transition-all duration-500">Update</li>
                  <li onClick={()=>handleDeletePost(post?.id)} className="hover:text-blue-500 cursor-pointer transition-all duration-500">Delete</li>
                </ul>}

                {upadteModal&&<div className="fixed inset-0 bg-black/30 z-10000 flex items-center justify-center h-screen">
            <div className="bg-white py-3 rounded w-[80%] lg:w-[50%]">
              <div className="p-3 border-b-2 border-gray-200 flex items-center justify-between">
                <h1 className=" text-blue-500 text-xl font-semibold">
                  Update Post
                </h1>
                <i
                  onClick={() => setupadteModal(false)}
                  className="fas fa-close mb-0 cursor-pointer text-gray-400"></i>
              </div>

              <form
              onSubmit={updatePostForm.handleSubmit(updatePost)}
                className="p-3 space-y-4">
                <div className="space-y-2">
                  <label htmlFor="body" className="block">
                    Body
                  </label>
                  <textarea
                  {...updatePostForm.register('body')}
                    id="body"
                    placeholder="Write Here...."
                    type="text"
                    className="border border-blue-500 rounded block w-full"
                  ></textarea>

                </div>
                <div className="space-y-2">
                  <label htmlFor="image" className="block">
                    Post Image
                  </label>
                  <input
                  {...updatePostForm.register('image',{
                    required : {
                      value : true,
                      message : "This input is required"
                    }
                  })}
                    id="image"
                    type="file"
                    className="border border-blue-500 rounded block w-full"
                  />


                    {updatePostForm.formState.errors.image &&
                  updatePostForm.formState.touchedFields.image ? (
                    <div
                      class="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
                      role="alert">
                      <span class="font-medium">
                        {updatePostForm.formState.errors.image.message}
                      </span>
                    </div>
                  ) : (
                    ""
                  )}





                
                
             
                  
                </div>
                <button
                  type="submit"
                  disabled={isUpdateLoading || !updatePostForm.formState.isValid}
                  className={`${isUpdateLoading || !updatePostForm.formState.isValid ? 'opacity-50' : 'opacity-100'} px-4 py-2 rounded text-white bg-blue-500 mt-4 cursor-pointer "`}>
                    {isUpdateLoading ? 'Loading....' : "Update Post"}
                </button>
              </form>
            </div>
          </div>}



              </div> : ""} 
            </div>
          </div>
       

        {/* end of post header */}

        {/* post image and content*/}
     <Link to={`/post-details/${post?._id}`}>
     
        <div>
          <p className="px-4 mb-5">{post?.body}</p>
          <div className="post-image w-full">
            {post?.image ? (
              <img
                src={post?.image}
                className="w-full size-125 object-cover"
                alt=""
              />
            ) : (
              ""
            )}
          </div>
        </div>
     </Link>

        {/* comment */}

        <div className="p-3 space-y-2">
          <form
            onSubmit={handleSubmit(addComment)}
            className="flex xl:flex-row flex-col xl:justify-between justify-center gap-3">
            <input
            onChange={watch('content')}
              {...register("content", {
                minLength: {
                  value: 2,
                  message: "Comment Content Must At Least Two Chars",
                },
                required: {
                  value: true,
                  message: "This Input Is Required",
                },
              })}
              type="text"
              id="commentContent"
              className="  border border-blue-700 rounded bg-white  xl:w-[80%] text-[15px]"
              placeholder="Write Your Comment...."
            />
            <button  disabled={getValues('content').length < 2 || isLoading} className={`${getValues('content').length < 2 || isLoading ? 'opacity-50' : 'opacity-100'} px-4 py-2 bg-blue-700 text-white cursor-pointer block rounded`}>
              {isLoading == true ? "Loading..." : "Add Comment"}
            </button>
          </form>

          {formState.errors.content && formState.touchedFields.content ? (
            <div
              className="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
              role="alert">
              <span className="font-medium">
                {formState.errors.content.message}
              </span>
            </div>
          ) : (
            ""
          )}
        </div>

        {post?.comments?.length == 0 ? (
          ""
        ) : (
          <p className="p-3 text-blue-700">Comments : </p>
        )}

        <div className="p-3 pb-4">
          {isShowAll == true ? (
            comments?.map((comment) => {
              return <Comment key={comment?.id} comment={comment} />;
            })
          ) : (
            <Comment comment={comments.at(0)} />
          )}
        </div>
      </div>
    </>
  );
}
