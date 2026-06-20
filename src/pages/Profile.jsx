import { Link } from "react-router-dom"
import React, { useEffect, useState } from 'react'
import  { FaUser } from "react-icons/fa";
import { useWishContext } from "../context/Wish.context"
import Habits from "../components/Habits"
import ActiveLabel from "../components/ui/ActiveLabel"


export default function Profile() {

  const {wishes} = useWishContext()
  const [wishlist, setWishlist] = useState([])

   const [user, setUser] = useState({
name: "John",
surname: "Doe",
interests: [
"Reading",
"Fitness"
],
favoriteCategories: [
"Health",
"Productivity"
],
habitsCompleted: [
"Drink Water",
"Morning Exercise"
]
})
const [habits, setHabits] = useState([])


useEffect(() => {
  console.log(wishes)
  if (!Array.isArray(wishes)) return
  const newHabits = wishes.reduce((acc, curr) => {
    return acc.concat(curr.habits || [])
  }, [])
  setHabits(newHabits)
}, [wishes])




  return (

     

    <div className="container flex  flex-col "> 
      
    <div className="flex flex-col w-full items-center pt-4 pb-4 "  >
      <div className="rounded-1 w-[100px]  h-[100px] border-2 border-almond-silk bg-gray-200 flex overflow-hidden" >
        {
         user.image ? <img src={user.image} className="h-12.5" />:
          <FaUser style={{fontSize: "100px", color: "grey" }} />
        }
         </div>
      
      
         <div className=" p-4 flex flex-col items-center ">
           <h1 className="text-2xl font-bold">{`${user.name} ${user.surname}`}</h1>
           <div> Seeker of trnaquilty </div>
         </div>
    </div>

    <div className="grid grid-cols-2 grid gap-8 pt-15 p-20">
     <div className="rounded-3 w-full bg-white p-8 shadow-almond-silk overflow-hidden">{wishes.filter((wish) => wish.status === "active").length} Wishes active  </div>
     <div className="rounded-3 w-full bg-white p-8 shadow-almond-silk overflow-hidden">{wishes.filter((wish) => wish.status === "completed").length} wishes completed </div>
     <div className="rounded-3 w-full bg-white p-8 shadow-almond-silk overflow-hidden"> <h2>My interests </h2> <div className="flex flex-row gap-2">{user.interests.map((interest) => <div>{interest}</div> )}</div></div>
    <div className="rounded-3 w-full bg-almond-silk p-8 shadow-almond-silk  max-h-[300px] position-relative"><h2>Current streaks</h2>
    <div className="flex flex-col gap-2 pt-4">{habits.slice(0,3).map((habit,id) => <Habits key={`habit-${id}`} habit={habit} />)}</div>
    <div className="w-full h-[10%] linear-gradient-to-t from-almond-silk to-transparent position-absolute bottom-0"></div>
    </div>
    </div>

    <div className="p-8 pt-4 rounded-3 m-20 mt-0 bg-white">
        <div className="flex flex-row gap-8 p-4 border-gray-100  items-center border-b-1">
        <div>
          <h2>Favorite categories</h2>
        </div>
        
          <div className="flex flex-row gap-4 pl-4">{user.favoriteCategories.map((category) => <ActiveLabel>{category}</ActiveLabel>)}
          </div>
      </div>
      <div className="flex flex-col gap-2 p-4 pt-9 pb-9 border-gray-100 border-b-1">
      <div>
          <h2>Calendar</h2>
        </div>
      </div>
      
      <div className="flex flex-col gap-2 p-4 pt-9  border-gray-100 ">
      <div>
          <h2>Settings</h2>
        </div>
      </div>

    </div>
    

    </div>
  )
}
