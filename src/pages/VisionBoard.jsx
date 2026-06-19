
import { useState } from "react"
import { useWishContext } from "../context/Wish.context"

export default function VisionBoard() {
  const { wishes, categories } = useWishContext()
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredWishes = wishes.filter((wish) => {
    return selectedCategory === "All" || wish.category === selectedCategory
  })

  return (
    <div>
      <h1>Vision Board</h1>

      <div>
        <button onClick={() => setSelectedCategory("All")}>All</button>
        {categories.map((category) => (
          <button key={category} onClick={() => setSelectedCategory(category)}>
            {category}
          </button>
        ))}
      </div>

      <div>
        {filteredWishes.map((wish) => (
          <div key={wish.id}>
            {wish.image && <img src={wish.image} alt={wish.title} />}
          </div>
        ))}
      </div>
    </div>
  )
}


