// import Home from './Home'
// import About from './About'
// import Contact from './Contact'

import { Link, Route, Routes } from "react-router-dom"
import About from "./About"
import Contact from "./Contact"
import Home from "./Home"

const App = () => {
  return (
    <>
      <p>App.jsx</p>

      <Link to={"/about"}>About</Link>
      <Link to={"/contact"}>Contact</Link>
      <Link to={"/home"}>Home</Link>

      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/home" element={<Home />} />
      </Routes>

    </>
  )
}

export default App
