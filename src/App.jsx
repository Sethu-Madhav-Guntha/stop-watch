import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import StopWatch from './components/StopWatch'

function App() {
  const [count, setCount] = useState(0)

  return (
      <div className='border border-2 border-danger m-3'>
        <StopWatch></StopWatch>
      </div>
  )
}

export default App
