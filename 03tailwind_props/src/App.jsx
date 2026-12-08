import { useState } from 'react'
import Card from './components/cards'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
 
       <h1
        className='bg-green-400 text-red-400 p-4 rounded-xl text-4xl'
      >Tailwind Test</h1>

      <Card username="Go version" version_cost="45"/>
      <Card username="Pro Version"/>

    </>
  )
}

export default App
