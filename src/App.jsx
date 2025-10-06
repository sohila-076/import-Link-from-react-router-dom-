import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/about'
import ContactUs from './components/contactus'
import Footer from './components/Footer'
import Shop from './components/shope'


function App() {
  return (
    <>
    <Router>
      <Navbar className="mb-50"/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/contactus" element={<ContactUs />} />
      </Routes>
      <Footer className="mt-0"></Footer>
    </Router>
  </>
  )
}

export default App
