import react from "react"
import Button from "../components/ui/Button"
import Card from "../components/ui/Card"
import Input from "../components/ui/Input"
import Loader from "../components/ui/Loader"
import ProgressBar from "../components/ui/progressBar"
import Select from "../components/ui/Select"
import ToastNotification from "../components/ui/toastNotification"
import Modal from "../components/ui/Modal"
import TemplateList from "../components/TemplateList"
import WishList from "../components/WishList"
import { useWishContext } from "../context/Wish.context"
import { useState, useEffect } from "react"

export default function Homepage() {

  const { wishes } =  useWishContext();

  const { wishList, setWishList } = useWishContext([]);

  


  return (
    <>
      <div className="container flex flex-col justify-center"> 
      <div classname = "flex flex-col mt-8 mb-8">
        <h1>Your latest wishes</h1>
          <WishList wishList={wishList} />
      </div>

       <h2>Create your dreams </h2>  

        <TemplateList />
        
      </div>
    </>
  )
}