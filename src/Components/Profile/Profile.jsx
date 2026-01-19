import React, { useContext, useEffect, useState } from "react";
import style from "./Profile.module.css";
import { useQuery } from "@tanstack/react-query";
import defaultImage from "../../assets/images/default-profile.png";
import axios from "axios";
import { useForm } from "react-hook-form";
import { userAuthContext } from "../../context/UserAuthContext";
import toast from "react-hot-toast";
import ModelOfChangePhoto from "../ModelOfChangePhoto/ModelOfChangePhoto";
import PostCard from "../PostCard/PostCard";

export default function Profile() {
  const { userAuth, setUserAuth } = useContext(userAuthContext);
  const userPosts = []
  const [isShow, setisShow] = useState(false);
  const [myIsloading, setmyIsloading] = useState(false);

  const { register, handleSubmit, trigger, formState, setValue, getValues } =
    useForm({
      defaultValues: {
        password: "",
        newPassword: "",
      },
      mode: "onChange",
    });

  function getUserData() {
    return axios.get(`https://linked-posts.routemisr.com/users/profile-data`, {
      headers: {
        token: localStorage.getItem("userToken") || "",
      },
    });
  }

  const { data, isLoading, error, isError } = useQuery({
    queryKey: ["getUserData"],
    queryFn: getUserData,
    select: (data) => data?.data?.user,
  });



  async function changePassword(myValues) {
    if (formState.isValid) {
      setmyIsloading(true);
      try {
        let respone = await axios.patch(
          "https://linked-posts.routemisr.com/users/change-password", myValues, {
            headers : {
            token : localStorage.getItem('userToken')
            }
          } );
        setmyIsloading(false);
        setisShow(false);
        setValue("password", "");
        setValue("newPassword", "");
        localStorage.setItem('userToken',respone.data.token);
        setUserAuth(respone.data.token);
        toast.success('Password Changed Successfully')
      } catch (err) {
        toast.error("Can't Change Your Password Please Try Again")
        setmyIsloading(false);
      }
    } else {
      setmyIsloading(false);
    }
  }




  // get user posts

  async function getUserPosts(){
    return await axios.get(`https://linked-posts.routemisr.com/users/${data?._id}/posts` , {
      headers : {
      token : localStorage.getItem('userToken') || ''
      }
    })
  }


  


  const getUserPostsQuery = useQuery({
  queryKey : ['getUserPosts'],
  queryFn : getUserPosts ,
  select : (data)=> data?.data?.posts,
  })


  console.log(getUserPostsQuery.data);

  if (isLoading) {
    return (
      <>
        <div className="fixed inset-0 h-screen flex items-center justify-center bg-black/30 z-10000">
          <div className="sk-cube-grid">
            <div className="sk-cube sk-cube1"></div>
            <div className="sk-cube sk-cube2"></div>
            <div className="sk-cube sk-cube3"></div>
            <div className="sk-cube sk-cube4"></div>
            <div className="sk-cube sk-cube5"></div>
            <div className="sk-cube sk-cube6"></div>
            <div className="sk-cube sk-cube7"></div>
            <div className="sk-cube sk-cube8"></div>
            <div className="sk-cube sk-cube9"></div>
          </div>
        </div>
      </>
    );
  }









  return (
    <>
      <div className="border border-gray-200 rounded-md p-4  mx-auto w-full">
        <div className="flex items-start gap-3 lg:items-center justify-between lg:flex-row flex-col">
          <div className="profile-header flex items-center gap-3">
            <img
              src={data?.photo ? data?.photo : defaultImage}
              className="size-10 rounded-full border border-gray-200"
              alt=""
            />
            <p>{data?.name}</p>
          </div>

          <div className="">
            <p>
              Email : <span className=" text-gray-500">{data?.email}</span>
            </p>
            <p>
              Date Of Birth :{" "}
              <span className=" text-gray-500">{data?.dateOfBirth}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center lg:flex-row flex-col gap-2 mt-3 ">
          <button
            onClick={() => setisShow(true)}
            className="lg:w-fit w-full px-4 py-2 rounded text-white bg-blue-500 cursor-pointer">
            Change Password
          </button>
          <div className="lg:w-fit w-full">
            <ModelOfChangePhoto />
          </div>
        </div>

        {/* start modal */}

        {isShow ? (
          <div className="fixed inset-0 bg-black/30 z-10000 flex items-center justify-center h-screen">
            <div className="bg-white py-3 rounded w-[80%] lg:w-[50%]">
              <div className="p-3 border-b-2 border-gray-200 flex items-center justify-between">
                <h1 className=" text-blue-500 text-xl font-semibold">
                  Change Password
                </h1>
                <i
                  onClick={() => setisShow(false)}
                  className="fas fa-close mb-0 cursor-pointer text-gray-400"></i>
              </div>

              <form
                onSubmit={handleSubmit(changePassword)}
                className="p-3 space-y-4">
                <div className="space-y-2">
                  <label htmlFor="oldPassword" className="block">
                    Old Password
                  </label>
                  <input
                    {...register("password", {
                      required: {
                        value: true,
                        message: "Old Password Is Required",
                      },
                      pattern: {
                        value:
                          /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
                        message:
                          "Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character.",
                      },
                    })}
                    id="oldPassword"
                    placeholder="Write Your Old Password...."
                    type="text"
                    className="border border-blue-500 rounded block w-full"
                  />

                  {formState.errors.password &&
                  formState.touchedFields.password ? (
                    <div
                      class="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
                      role="alert">
                      <span className="font-medium">
                        {formState.errors.password.message}
                      </span>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
                <div className="space-y-2">
                  <label htmlFor="newPassword" className="block">
                    New Password
                  </label>
                  <input
                    {...register(
                      "newPassword",
                      {
                        required: {
                          value: true,
                          message: "New Password Is Required",
                        },
                      },
                      {
                        pattern: {
                          value:
                            /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
                          message:
                            "Please Enter Valid Password (Password Must Be Includes Special Chars and At least one Capital Chars and at least one small char",
                        },
                      },
                    )}
                    id="newPassword"
                    placeholder="Write Your New Password...."
                    type="text"
                    className="border border-blue-500 rounded block w-full"
                  />

                  {formState.errors.newPassword &&
                  formState.touchedFields.newPassword ? (
                    <div
                      class="p-4 mb-4 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
                      role="alert">
                      <span class="font-medium">
                        {formState.errors.newPassword.message}
                      </span>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
                <button
                  type="submit"
                  disabled={!formState.isValid}
                  className={`${!formState.isValid ? "opacity-50" : "opacity-100"}" px-4 py-2 rounded text-white bg-blue-500 mt-4 cursor-pointer"`}>
                  {myIsloading ? "Loading...." : "Change Password"}
                </button>
              </form>
            </div>
          </div>
        ) : (
          ""
        )}

        {/* end modal */}




      <div className="space-y-5 mt-5">

        {getUserPostsQuery.data?.map((post)=>{

          return <PostCard post={post} key={post?.id} isShowAll={true}/>
        })}
      </div>




      </div>
    </>
  );
}
