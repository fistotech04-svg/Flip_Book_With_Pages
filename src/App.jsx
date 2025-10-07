import Flipbook from './Components/Flipbook'
import {Route, BrowserRouter as Router, Routes } from 'react-router-dom'

function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path='/Flip_Book_With_Pages' element={<Flipbook/>}/>
      </Routes>
    </Router>
    </>
  )
}

export default App
