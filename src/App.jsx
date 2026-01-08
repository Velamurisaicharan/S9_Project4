import { BrowserRouter, Route, Routes } from "react-router-dom"
import About from "./components/About"
import Home from "./components/Home"
import Master from "./components/Master"
import ContectUs from "./components/ContectUs"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Master />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/ContectUs" element={<ContectUs />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App