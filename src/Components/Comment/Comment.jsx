import React, { useState } from "react";
import style from "./Comment.module.css";
import defaultImage from "../../assets/images/default-profile.png";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";

export default function Comment({ comment }) {
  const [myComment , setComment] = useState(comment);
  const [updateCommentModel, setupadteCommentModel] = useState(false);
  const [UpdateCommentLoading, setsetUpdateCommentLoading] = useState(false);
  const queryClient = useQueryClient();
  const {
    data: { user },
  } = queryClient.getQueryData(["getUserData"]);
  const [commentModal, setCommentModal] = useState(false);
  const updateCommentForm = useForm({
    defaultValues: {
      content: "",
    },
  });

  async function handleDeleteComment() {
    try {
      let response = await axios.delete(
        `https://linked-posts.routemisr.com/comments/${myComment?._id}`,
        {
          headers: {
            token: localStorage.getItem("userToken") || "",
          },
        },
      );
      if (response.data.message == "success") {
        toast.success("Comment Deleted Successfully");
        queryClient.invalidateQueries({queryKey : ["getUserPosts"]})
        queryClient.invalidateQueries({queryKey : ["getSinglePost"]})
        queryClient.invalidateQueries({queryKey : ["getPosts"]})
      }
    } catch (error) {
      toast.error("Can't Delete Comment");
    }
  }

  function handleUpdateComment() {
    setupadteCommentModel(true);
  }

  async function updateComment(myValues) {
    setsetUpdateCommentLoading(true);
    try {
      let response = await axios.put(
        `https://linked-posts.routemisr.com/comments/${myComment?._id}`,
        myValues,
        {
          headers: {
            token: localStorage.getItem("userToken") || "",
          },
        },
      );
      if (response.data.message == "success") {
        toast.success("Comment Updated Successfully");
        setComment(response?.data?.comment)
        console.log(comment , 'after update')
        setupadteCommentModel(false);
        setsetUpdateCommentLoading(false);
      }
    } catch (err) {
      toast.error("Can't Update Comment Please Try in Another Time");
      setsetUpdateCommentLoading(false);
    }
  }

  return (
    <>
      <div className="rounded-xl bg-slate-300 p-2 lg:p-3 my-4 w-full md:w-[80%] mx-auto ">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 lg:gap-2">
            <img
              src={defaultImage}
              className="size-8.75 object-cover rounded-full"
              alt=""
            />
            <p className="text-sm">{myComment?.commentCreator?.name}</p>
          </div>

          <div className="flex items-center gap-3">
            <p className="text-sm">{myComment?.createdAt.slice(0, 10)}</p>

            {myComment?.commentCreator?._id == user._id ? (
              <div className="relative">
                <i
                  className="fa-solid fa-ellipsis cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCommentModal(!commentModal);
                  }}></i>

                {commentModal && (
                  <ul className="list-none absolute -left-10 bg-gray-300 p-3 rounded space-y-3">
                    <li
                      onClick={handleUpdateComment}
                      className="hover:text-blue-500  cursor-pointer transition-all duration-500">
                      Update
                    </li>
                    <li
                      onClick={() => handleDeleteComment()}
                      className="hover:text-blue-500 cursor-pointer transition-all duration-500">
                      Delete
                    </li>
                  </ul>
                )}

                {updateCommentModel && (
                  <div className="fixed inset-0 bg-black/30 z-10000 flex items-center justify-center h-screen">
                    <div className="bg-white py-3 rounded w-[80%] lg:w-[50%]">
                      <div className="p-3 border-b-2 border-gray-200 flex items-center justify-between">
                        <h1 className=" text-blue-500 text-xl font-semibold">
                          Update Comment
                        </h1>
                        <i
                          onClick={() => setupadteCommentModel(false)}
                          className="fas fa-close mb-0 cursor-pointer text-gray-400"></i>
                      </div>

                      <form
                        onSubmit={updateCommentForm.handleSubmit(updateComment)}
                        className="p-3 space-y-4">
                        <div className="space-y-2">
                          <label htmlFor="content" className="block">
                            Content
                          </label>
                          <textarea
                            {...updateCommentForm.register("content", {
                              required: {
                                value: true,
                                message: "This Input is Required",
                              },
                              minLength: {
                                value: 2,
                                message: "must write at least 2 chars",
                              },
                            })}
                            id="content"
                            placeholder="Write Here...."
                            type="text"
                            className="border border-blue-500 rounded block w-full resize-none"></textarea>

                          {updateCommentForm.formState.errors.content &&
                            updateCommentForm.formState.touchedFields
                              .content && (
                              <div
                                class="p-4 mt-2 text-sm text-fg-danger-strong rounded-base bg-danger-soft"
                                role="alert">
                                <span class="font-medium">
                                  {
                                    updateCommentForm.formState.errors.content
                                      .message
                                  }
                                </span>
                              </div>
                            )}
                        </div>

                        <button
                          type="submit"
                          disabled={
                            UpdateCommentLoading ||
                            !updateCommentForm.formState.isValid
                          }
                          className={`${UpdateCommentLoading || !updateCommentForm.formState.isValid ? "opacity-50" : "opacity-100"} px-4 py-2 rounded text-white bg-blue-500 mt-4 cursor-pointer "`}>
                          {UpdateCommentLoading
                            ? "Loading...."
                            : "Update Comment"}
                        </button>
                      </form>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              ""
            )}
          </div>
        </div>

        <p className="mt-3">{myComment?.content}</p>
      </div>
    </>
  );
}
