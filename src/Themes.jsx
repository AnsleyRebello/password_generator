import { useState } from "react"

function Themes() {
  const [isDark, setIsDark] = useState(false)

  return (
    <>
      <div
        className={`w-full h-screen flex flex-col items-center justify-center 
        ${isDark ? "bg-black text-white" : "bg-white text-black"}`}
      >
        <button
          onClick={() => setIsDark((prev) => !prev)}
          className="bg-gray-700 text-white px-4 py-2 rounded"
        >
          Toggle Dark Mode
        </button>
        <p className="mt-4">Theme: {isDark ? "Dark" : "Light"}</p>
      </div>
    </>
  )
}

export default Themes
