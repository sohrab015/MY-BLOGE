import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Blogs from './Components/Blogs/Blogs'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar></Navbar>

      <div className="main-container flex flex-col md:flex-row">

        <div className="left-container md:not-first:not-odd:w-[70%]">
          <Blogs></Blogs>
        </div>

        <div className="right-container md:w-[30%]">
          <h1>Reading Time: 0</h1>
          <h1>BookMarkedCount: 0</h1>
        </div>
      </div>
    </>
  )
}

export default App
