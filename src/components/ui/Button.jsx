import { Link } from "react-router-dom"

export default function Button({ children, link, type = "button", onClick, className = "" }) {
  const sharedClasses = `bg-powder-blush hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-2 whitespace-nowrap ${className}`

  if (link) {
    return (
      <div className="mt-4 mb-4">
        <Link to={link} className={sharedClasses} onClick={onClick}>
          {children}
        </Link>
      </div>
    )
  }

  return (
    <div className="mt-4 mb-4">
      <button type={type} className={sharedClasses} onClick={onClick}>
        {children}
      </button>
    </div>
  )
}