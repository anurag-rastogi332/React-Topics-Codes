import { Routes, Route, Link } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import User from './pages/User'

const App = () => {

  return (
    <div>

      <nav
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <Link to="/">Home</Link>

        <Link to="/about">About</Link>

        <Link to="/contact">Contact</Link>

        <Link to="/user/anurag">Anurag</Link>

      </nav>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/user/:name" element={<User />} />

      </Routes>
     
     

    </div>
  )
}

export default App