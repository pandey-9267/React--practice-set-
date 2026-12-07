import { useState } from "react"


function App() {

  // let counter = 5;
  const [counter, setCounter] = useState(15)

  // created function for add value
  const addValue = () => {
  if (counter >= 20) {
    alert("Cannot add more than 20");
    return;
  }

  setCounter(counter + 1);
  }


  // created function for remove value
  const removeValue = () => {
  if (counter <= 0) {
    alert("Cannot goes less than 0");
    return;
  }

  setCounter(counter - 1);
  }


  return (
    <div className="container">

      <h1>First Project woth React</h1>

      <h2>COUNTER VALUE : {counter}</h2>

      <button
        onClick={addValue}
      >ADD VALUE {counter}</button>

      <br />

      <button
        onClick={removeValue}
      >REMOVE VALUE {counter} </button>

      <p>footer : {counter}</p>

    </div>
  )
}

export default App
