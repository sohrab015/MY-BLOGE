
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Blogs from './Components/Blogs/Blogs'
import { useState } from 'react'
import BookmarkList from './Components/bookmarkList/BookmarkList'

function App() {
  const [bookmark, setBookmark] = useState([])

  const dltCard = (id) => {
    setBookmark(newBookmark => newBookmark.filter(item => item.id !== id))
  }

  const handleBookMarks = (blog) => {
    // console.log(blog)
    if (!bookmark.includes(blog)) {
      setBookmark([...bookmark, blog])
    }
  }

  console.log(bookmark)

  return (
    <>
      <Navbar></Navbar>

      <div className="main-container gap-5 flex flex-col md:flex-row">

        <div className="left-container md:not-first:not-odd:w-[70%]">
          <Blogs handleBookMarks={handleBookMarks}></Blogs>
        </div>

        <div className="right-container mx-10 md:w-[30%]">
          <h1>BookMarked Count: {bookmark.length}</h1>

          {
            bookmark.map((e, idx) => <BookmarkList key={idx} dltCard={dltCard} e={e}></BookmarkList>)
          }
        </div>
      </div>
    </>
  )
}

export default App
