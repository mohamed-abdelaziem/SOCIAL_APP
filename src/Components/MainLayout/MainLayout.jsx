import style from "./MainLayout.module.css";
import Navbar from './../Navbar/Navbar';
import { Outlet } from "react-router-dom";
import Footer from "../Footer/Footer";


export default function MainLayout() {
  return (
    <>
  
    <Navbar/>
   <div className="flex flex-col min-h-screen ">
    <div className="lg:w-[80%] w-full mx-auto mt-20 lg:p-10 p-4 grow">
    <Outlet/>
    </div>
     <Footer/>
   </div>


   



    
    </>


  )
}
