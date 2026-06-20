import { Link } from "react-router-dom"

export default function Card({ children, link }) {
  const content = (
    <div className="bg-white shadow-md p-4 rounded-4 w-full">
      {children}
    </div>
  )

  if (link) {
    return (
      <Link to={link} className="block">
        {content}
      </Link>
    )
  }

  return content
}