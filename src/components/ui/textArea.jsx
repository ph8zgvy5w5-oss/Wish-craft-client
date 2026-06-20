import react from "react"

export default function TextArea({ children, className = "", placeholder, label, value, onChange }) {
  return (
    <>
      <label>{children}</label>
      <textarea
        name={label}
        className={`w-full bg-almond-silk h-32 px-5 py-3 rounded-5 text-sm focus:outline-none resize-none ${className}`}
        placeholder={placeholder}
        onChange={onChange}
        value={value}
      ></textarea>
    </>
  )
}
