import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { baseUrl } from "../../Base/baseUrl";
import PostCard from "../PostCard/PostCard";
import CreatePost from "../CreatePost/CreatePost";

export default function Home() {

let postsResponse = [];

function getPosts() {
return axios.get(`${baseUrl.baseUrl}/posts`,{headers : {
token : localStorage.getItem('userToken') || ''
}})
}

const {data , isLoading , isError , error} = useQuery({
queryKey : ["getPosts"],
queryFn : getPosts,
staleTime : 20000,
retry : 5,
select : (data) => data?.data?.posts
});

postsResponse = data;
console.log( 'posts response ', postsResponse);

if(isLoading){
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
    <CreatePost getPosts={getPosts}/>
      <div className="space-y-5">
        {postsResponse?.map((post) => {
        return (
        <PostCard isShowAll={false} key={post.id} post={post}/>
        );
      })}
      </div>




    </>
  );
}
