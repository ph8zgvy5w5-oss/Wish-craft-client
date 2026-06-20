import React from 'react'
import { Link } from "react-router-dom"
import {useState, useEffect, useContext } from "react"
import Button from '../components/ui/Button'
import ProgressBar from '../components/ui/progressBar'
import { useParams,useNavigate } from 'react-router-dom'
import { useWishContext } from '../context/Wish.context'
import Card from '../components/ui/Card'
import Mountain from '../assets/Images/Mountain.png'
import Habits from '../components/Habits'
import Agenda from '../assets/Images/Agenda.png'
import Loader from '../components/ui/Loader'
import { formatDistance, differenceInDays } from 'date-fns' 




export default function WishPage() {


 const {getWish, deleteWish,updateHabits} = useWishContext()
 const [wishList, setWishList] = useState([])
 const {id} = useParams()
 const [item, setItem] = useState({})
 const [habits, setHabits] = useState([])
 const [days, setDays] = useState(0)


const navigate = useNavigate();


useEffect(() => {
  const fetchWish = async () => {
    const wish = await getWish(id);
    if (wish) {
      setItem(wish);
      if (wish.createdAt) {
        const createdDate = new Date(wish.createdAt);
        setDays(differenceInDays(new Date(), createdDate));
      }
    }
  };

  fetchWish();
}, [getWish, id]);


  console.log(Mountain)


 
if (!item) {
  return <Loader />;
  
}else{
  return (<div className="container">
    < div className= " flex flex-col items-center w-full justify-center h-fit p-8" >
    <div className="w-full h-[600px] bg-cover  overflow-hidden relative" style={{backgroundImage:`url(${item.image})`}}>
      
      <div className="w-full h-full bg-linear-to-t from-white  to-transparent  flex flex-col p-30 items-start justify-center">
        <div>Active dream</div>
        <h1 className="text-2xl">{item.title}</h1>
        <div className="rounded-4 mt-8 bg-gray-200 p-8 pt-8 w-100">
          <div>{`${item.category} wish`}</div>
          <ProgressBar  label="hello" habits={item && item.habits}></ProgressBar>
        </div>
    
         </div>
    </div>
    <div className="w-full h-full grid-cols-2 grid gap-8 pt-15 p-20">
      <div className="rounded-3 w-full bg-white p-8 shadow-almond-silk overflow-hidden"  ><h2>Description of dream</h2>
      {item.description}
      </div >
      <div className="w-full bg-white shadow-almond-silk overflow-hidden rounded-3 bg-no-repeat bg-right bg-contain" style={{backgroundImage: `url(${Agenda})`}}  >
        <div className=" w-full h-full bg-linear-to-t from-white p-8 to-transparent  flex flex-col rounded-3 items-start justify-center"><h2>Currently</h2>
      {`${days}days of manifesting`}
          </div>
      </div>
      <div className="rounded-3 bg-almond-silk p-8 pt-4 shadow-almond-silk flex flex-col gap-2">
        <div className= "flex flex-row mb-4 pl-2 justify-between items-center">
          <h2>Daily Micro-habits</h2>
        <Button>Add Streak</Button>
        </div>
        {item.habits && item.habits.map((habit, index) => (
          <Habits key={`${habit.title}-${index}`} habit={habit} />
        ))}</div>
      <div className="rounded-3 backdrop-blur-sm  flex flex-col justify-end  bg-cover h-[200px] bg-no-repeat p-8 shadow-almond-silk text-white" style={{backgroundImage:`url(${Mountain})`}}  > 
    
      <h2>Launch Another Dream</h2>
      <div className="flex flex-row gap-2">
      <Button onClick={async () => {
        await deleteWish(id)
        navigate("/wishes")
      }}>Delete</Button>
      <Button>View Gallery</Button>
      </div>
      </div>
    </div>
    </div>
    </div>
  )
  }
}
  
