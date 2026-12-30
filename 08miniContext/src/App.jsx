import Login from "./components/Login"
import Profile from "./components/Profile"
import UserContextProvider from "./context/UserContextProvider"
import { Routes, Route } from 'react-router-dom'


function App() {


  return (
    <UserContextProvider>
      {/* ////////////////////// */}
      <Routes>
        <Route path="/" element={<Login />}/>
        <Route path="/profile" element={<Profile />}/>
      </Routes>
    </UserContextProvider>
  )
}

export default App
