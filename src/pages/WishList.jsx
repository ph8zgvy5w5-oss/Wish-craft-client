//import LoadBar from "../components/LoadBar"
import WishlistComponent from "../components/WishList";
import WishCard from "../components/WishCard";
import { useWishContext } from "../context/Wish.context";
import Button from "../components/ui/Button";
//import Card from "../components/ui/Card";

function WishListPage() {
  const { wishes, updateWish } = useWishContext();

  // if(!models) return <LoadBar /> 

  return (
    <div className="text-red-300 text-2xl font-serif text-center font-stretch-ultra-condensed">
      Wonderfull dream to live
    <div> <p className="text-sm text-center ">
  Between the lines of our lives, quiet whispers gleam,<br />
  Longings for journeys, and corners to dream.<br />
  Leave your wishes here, hold the fleeting day,<br />
  And plant the seeds of tomorrow along the way...
</p>
</div>

<div>
  {wishes.map((wish) => {
   console.log(wish);

   return (
    <div key={wish.id}>
      <Link to ={`/wishes/${wish.id}`}>
      <h2> {wish.title}</h2>
      </Link>

      <p> {wish.category}</p>
      <p> {wish.description}</p>
      <p> {wish.frequency}</p>
      
      <button onClick={() => deleteWish(wish.id)}>Delete</button>

      <Link to={`/edit/${wish.id}`}>
            <button> Edit </button>
          </Link>
   </div>


    )
      <h2>Wonderfull dream to live</h2>
  
      <p className="text-base md:text-lg text-slate-500 font-serif italic leading-relaxed">
        Between the lines of our lives, quiet whispers gleam,<br />
        Longings for journeys, and corners to dream.<br />
        Leave your wishes here, hold the fleeting day,<br />
        And plant the seeds of tomorrow along the way...
      </p>
  
    <div className="mb-12 p-5">
      <WishlistComponent />
    </div>

      <hr className="border-slate-200  box-border" />

      <div className="max-w-7xl mx-10 px-9 py-7 bg-warm-sand rounded-2 min-h-screen">
        <h2>Wish Model would you like :</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishes && wishes.map(item => (
            <WishCard
              key={item.id}
              title={item.title}
              description={item.description}
              image={item.image}
              category={item.category}
              actionButton={
                <Button onClick={() => updateWish(item)}>➕ Add to my list</Button>
              }
            />
          ))}
        </div>
      </div>
    </div> 
  );
}

export default WishListPage;
