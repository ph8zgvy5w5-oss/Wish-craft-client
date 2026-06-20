import Card from "./ui/Card"
//import { useState } from "react";
import Button from "./ui/Button";
import ProgressBar from "./ui/progressBar";
import { useWishContext } from "../context/Wish.context";

function WishCard({ wish = {}, link, actionLabel, onAction }) {

  const { id, image, category, title, description,habits } = wish;
  const cardLink = link !== undefined ? link : id ? `/wishes/${id}` : undefined;

  return (
    <Card link={cardLink}>
    <div className="h-[200px] overflow-hidden"> 
      <img src={image} alt={title} className="wish-card-img"  />
      </div>

      <div className="p-4">
        <div className="w-full">
          <span className="text-xs font-bold text-gray-400 uppercase">{category}</span>
          <h3 className="text-xl font-bold mt-1">{title}</h3>
          <p className="text-slate-600 text-sm mt-2">{description}</p>
        {habits && <ProgressBar label="Dream progress" habits={habits} />}

          

         <div className="mt-4 flex justify-center">
           {actionLabel ? (
             <Button
               type="button"
               onClick={(event) => {
                 event.preventDefault()
                 event.stopPropagation()
                 onAction?.()
               }}
             >
               {actionLabel}
             </Button>
           ) : (
             <Button>View</Button>
           )}
         </div>
        </div>
       </div>
    </Card>
  );
}

export default WishCard;
