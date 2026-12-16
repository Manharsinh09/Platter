import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Signin } from './pages/Signin'
import { Signup } from './pages/Signup'
import { ForgotPassword } from './pages/ForgotPassword'
import useGetCurrentUser from './hooks/useGetCurrentUser'
function App() {
  useGetCurrentUser();
  return (

    <BrowserRouter>
      <Routes>
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </BrowserRouter>


  )
}

export default App
