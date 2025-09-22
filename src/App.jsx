import { useState, useCallback, useEffect, useRef } from "react"

function App() {
  // Step 1: Setting the Use State to default values.
  const [length, setLength] = useState(8) // default value
  const [numberAllowed, setNumberAllowed] = useState(false) // default value
  const [charAllowed, setCharAllowed] = useState(false) // default value
  const [password, setPassword] = useState("") // default value

  // useRef hook
  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    console.log("useCallback")

    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) {
      str += "0123456789"
    }

    if (charAllowed) {
      str += "!@#$%^&*-_+=[]{}~`"
    }

    // creating random no logic
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char) // take it from string
    }

    setPassword(pass)
  }, [length, numberAllowed, charAllowed])
  // useCallback == optimize

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, 999)
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
    console.log("useEffect")
  }, [length, numberAllowed, charAllowed, passwordGenerator])
  // useEffect == Chedchaad.

  return (
    <>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
        
        {/* input field */}
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password} // whats written in state
            className="outline-none w-full py-1 px-3"
            placeholder="Password"
            readOnly
            ref={passwordRef} // Hawa mein thodi lagega na hook?!
          />
          <button
            onClick={copyPasswordToClipboard}
            className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0"
          >
            copy
          </button>
        </div>

        <div className="flex text-sm gap-x-2">
          
          {/* input field */}
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setLength(e.target.value) // event object
              }}
            />
            <label>Length: {length}</label>
          </div>
          
          {/* number checkbox */}
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={numberAllowed}
              id="numberInput"
              onChange={() => {
                setNumberAllowed((prev) => !prev) // flipper
              }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>

          {/* character checkbox */}
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="characterInput"
              onChange={() => {
                setCharAllowed((prev) => !prev)
              }}
            />
            <label htmlFor="characterInput">Characters</label>
          </div>
          
        </div>
      </div>
    </>
  )
}

export default App
