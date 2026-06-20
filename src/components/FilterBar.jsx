import ActiveFilter from "./ui/ActiveFilter"
import Button from "./ui/Button"
import {useState, useEffect} from "react"



export default function FilterBar({ search, setSearch, list=[], categories }) {
  const [active, setActive] = useState(0)

  console.log("filter", search)

  return (
    <div className="flex gap-2 p-2 self-center">
      {categories.map((category, index) =>
         (
          <ActiveFilter
            active={active}
            index={index}
            setActive={setActive}
            onClick={() => {
              setSearch(category === "All" ? list : list.filter((item) => item.category.toLowerCase() === category.toLowerCase()))
              setActive(index)
            }}
            key={`${category}-${index}`}
          >
            {category}
          </ActiveFilter>
        ) 
      )}
    </div>
  )
}
