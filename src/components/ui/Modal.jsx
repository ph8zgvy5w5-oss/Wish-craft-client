export default function Modal({children,show}){

if (!show) return null

 return(
    <div className="w-full h-0">
      <div className="absolute  z-50 box-shadow shadow-gray bg-white p-4 rounded-6">{children}</div>
    </div>
  )
}