//import { useContext } from "react"
//import { WishContext } from "../context/Wish.context"
import { useWishContext } from "../context/Wish.context"
import WishCard from "./WishCard"

function WishList({ wishList}) {
  const { wishes, updateWish } = useWishContext([])
  console.log("this is the wishList pages", wishes)



  return (
  
  <div className="text-font-serif max-w-7xl mx-auto px-4 py-3 bg-warm-sand  p-4 rounded-2">
{/*  { wishes ? wishes.map( wishes => ) : <LoadBar /> } */}
   <h2 className="text-red-300 text-2xl font-serif text-center font-stretch-ulgittra-condensed">My Personal Wishes ({wishes.length})</h2>

    <div className="grid grid-cols-3 gap-4">{ wishes ? wishes.map( wish => <WishCard key={wish.id} {...wish} /> ) : <LoadBar /> }</div>
    
  </div>
  )
}
export default WishList;

