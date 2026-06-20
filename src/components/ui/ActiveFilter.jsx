export default function ActiveFilter({children,active,setActive, index, onClick}) {

let isActive = active === index

 if( isActive) {return (
    <div className="mt-2">
      <button  className="bg-amber-950 text-white font-bold py-2 px-4 rounded-2">{children}</button>
    </div>
  )
}

else 

  {
return (
<div className="mt-2">
      <button onClick={onClick} className="bg-powder-blush text-white font-bold py-2 px-4 rounded-2">{children}</button>
    </div>

)


  }
}