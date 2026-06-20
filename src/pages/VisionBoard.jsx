
import { useState } from "react"
import { useWishContext } from "../context/Wish.context"
import ActiveLabel from "../components/ui/ActiveLabel"

export default function VisionBoard() {
  const { wishes = [], categories = [] } = useWishContext()
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredWishes = (wishes || []).filter((wish) => {
    return selectedCategory === "All" || wish.category === selectedCategory
  })

  return (
    <div className="flex flex-col container">
      <h1>Vision Board</h1>

      <div className="flex flex-row flex-wrap width-full gap-2 pt-4 pb-8">
        <ActiveLabel key="All" active={selectedCategory} setActive={setSelectedCategory} index={"All"}>All</ActiveLabel>
        {categories.map((category) => (
          <ActiveLabel key={category} active={selectedCategory} setActive={setSelectedCategory} index={category}>{category}</ActiveLabel>
        ))}
      </div>

      <div className="grid grid-cols-3">
        {filteredWishes.map((wish) => (
          <div key={wish.id || wish._id}>
            {wish.image && <img src={wish.image} alt={wish.title} className="object-cover h-100 w-100" height="100%"/>}
          </div>
        ))}
      </div>
    </div>
  )
}


