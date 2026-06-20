export default function ActiveLabel({ children, active, setActive, index }) {
  const isActive = active === index

  if (isActive) {
    return (
      <div className="mt-2">
        <button className="bg-powder-blush text-white font-bold py-2 px-4 rounded-2 whitespace-nowrap">{children}</button>
      </div>
    )
  }

  return (
    <div className="mt-2">
      <button onClick={() => setActive(index)} className="bg-warm-sand text-brown font-bold py-2 px-4 rounded-2 whitespace-nowrap">{children}</button>
    </div>
  )
}