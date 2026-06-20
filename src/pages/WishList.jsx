//import LoadBar from "../components/LoadBar"
import Wishlist from "../components/WishList";
import TemplateList from "../components/TemplateList";
import WishCard from "../components/WishCard";
import { useWishContext } from "../context/Wish.context";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { useContext, useState, useEffect } from "react"
import SearchBar from "../components/SearchBar"
import FilterBar from "../components/FilterBar"
import ProgressBar from "../components/ui/progressBar"



function WishListPage() {

  const { wishes } = useWishContext();
  const [wishList, setWishList] = useState([])
    const [search, setSearch] = useState([])
    const categories = ["All","tech", "lifestyle", "travel", "creativity"]

 const getWishList =()=> {
     if (Array.isArray(wishes)) {
      setWishList(wishes)
      setSearch(wishes)
    }
  }

  useEffect(() => {
   getWishList()
  }, [wishes])

  console.log(`wishes result`, search)

 



  // if(!models) return <LoadBar /> 

  return (
    <div className="container">
      
      <div className="text-red-300 text-2xl font-serif text-center font-stretch-ultra-condensed">
        <h2>Wonderfull dream to live</h2>
        <p className="text-base md:text-lg text-slate-500 font-serif italic leading-relaxed">
          Between the lines of our lives, quiet whispers gleam,<br />
          Longings for journeys, and corners to dream.<br />
          Leave your wishes here, hold the fleeting day,<br />
          And plant the seeds of tomorrow along the way...
        </p>
       < div className= "flex flex-col  w-full justify-center h-fit p-8" >
      
      <SearchBar wishList={wishList} setSearch={setSearch}  />
      <FilterBar search={search} setSearch={setSearch} list={wishList} categories={categories} />
      </div>
      
      <div className="mb-12 p-5">
       
       {wishes? <Wishlist wishList={search} /> : <TemplateList />}
      </div>
        
      </div>
    </div>
  );
}

export default WishListPage;


