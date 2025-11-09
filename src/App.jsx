import { useRef } from "react"

function App() {

  const inputRef = useRef(null)

  const focsusInput = () => {
    inputRef.current.focus()
  }

  const showInput = () => {
    alert(inputRef.current.value)
  }
  return (
    <>
      <div>
        <input ref={inputRef} type="text" placeholder="...." />

        <button onClick={focsusInput}>focus berish</button>
        <button onClick={showInput}>qiymatni korish</button>
      </div>
    </>
  )
}

export default App
