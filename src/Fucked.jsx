import { useState, useEffect, useCallback, useRef } from "react"

function Fucked() {
  // useState
  const [name, setName] = useState("") // state var, state setter

  const [count , setCount] = useState(null)

  // useRef
  const inputRef = useRef(null)

  const [upper , setUpper] = useState(false)

  // useEffect
  useEffect(() => {
    console.log("Name changed:", name)
  }, [name])

  // useCallback: clears the name
  const clearName = useCallback(() => {
    setName("")
    inputRef.current?.focus()
  }, [])

  return (
    <div className="p-6 max-w-sm mx-auto bg-gray-800 text-orange-500 rounded-lg shadow-md">
      <h1 className="text-xl mb-4">Simple Hook Demo</h1>

      {/* Input field */}
      <input
        ref={inputRef}
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        className="w-full p-2 mb-3 text-black rounded"
      />

      {/* Button */}
      <button
        onClick={clearName}
        className="bg-blue-600 text-white px-4 py-1 rounded"
      >
        Clear
      </button>

    <div className="flex items-center gap-2 mt-3">
    <input
    type="checkbox"
    checked={upper}
    onChange={() => setUpper((prev) => !prev)}
  />
  <label>Show in UPPERCASE</label>
  </div>

  <div className="mt-4">
  <p>Current Count: {count}</p>
  <button 
    onClick={() => setCount((prev) => prev + 1)}
    className="bg-green-600 text-white px-3 py-1 rounded ml-2"
  >
    +1
  </button>
</div>



<p className="mt-4">Hello: {upper ? name.toUpperCase() : name || "____"}</p>

    </div>
  )
}

export default Fucked
