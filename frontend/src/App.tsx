import { BrowserRouter, Route, Routes } from "react-router-dom"
import Dashboard from "./screens/Dashboard"
import Signup from "./screens/Signup"
import Signin from "./screens/Signin"

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App