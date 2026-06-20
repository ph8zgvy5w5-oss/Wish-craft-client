import Card from "../components/ui/Card"
//import { useState } from "react";
import Button from "./ui/Button";
//import ProgressBar from "./ui/progressBar";

function WishCard({ image, category, title, description }) {
  //const [ startDate, setStartDate] = useState("2026-06-13")
  return (
    <Card>
    <div className={`wish-card ${category}`}> 
      <img src={image} alt={title} className="wish-card-img" />
      </div>

      <div className="p-4">
        <div className="wish-card-content">
          <span className="text-xs font-bold text-gray-400 uppercase">{category}</span>
          <h3 className="text-xl font-bold mt-1">{title}</h3>
          <p className="text-slate-600 text-sm font-serif mt-2">{description}</p>
        {/* <ProgressBar></ProgressBar> */}

         <div className="p-1 text-xs">
      {/*    <label htmlFor="dep">Date &nbsp;</label>
         <input
            id="dep"
            name="dep"
            type="date"
            min="2022-06-13"
            max="2035-12-31"
            value={startDate} 
            onChange={(e) => {setStartDate(e.target.value);
            console.log("select date:", e.target.value); }} /> */}
             </div> 

         <div className="mt-4">
           <Button>{Button}🤍</Button>
         </div>
        </div>
       </div>
    </Card>
  );
}

export default WishCard;
