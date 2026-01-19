import React, { useState } from 'react'
import style from "./PostDetails.module.css";
import { data, Navigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import PostCard from '../PostCard/PostCard';

export default function PostDetails() {
const {id} = useParams();
console.log(id);
let singlePost = {};


function getSinglePost(){
if(id){
return axios.get(`https://linked-posts.routemisr.com/posts/${id}` , {headers : {
token : localStorage.getItem('userToken') || ""
}})
}
}


const singlePostQuery = useQuery({
queryKey : ['getSinglePost'],
queryFn : getSinglePost ,
select : (data)=> singlePost = data.data.post
})




if(singlePostQuery.isLoading){
return (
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
);
}


  return (
    <>
    
    <PostCard post={singlePost} isShowAll={true}/>
    </>
  )
}
