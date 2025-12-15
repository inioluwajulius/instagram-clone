import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './component/Home'
import SplashScreen from './component/SplashScreen.JSX'
import InstagramLogin from './component/InstagramLogin'
import ThemeToggle from './component/ThemeToggle'
import MobileNumberPage from './component/MobileNumberPage'
import EmailOnboarding from './component/EmailOnboarding'
import ConfirmationCode from './component/ConfirmationCode'

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
    <BrowserRouter>
      <ThemeToggle />
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/home" element={< Home/>} />
        <Route path="/login" element={<InstagramLogin />} />
        <Route path="/mobilenumber" element={<MobileNumberPage />} />
        <Route path="/emailsignup" element={<EmailOnboarding />} />
        <Route path="/confirmation" element={<ConfirmationCode />} />
        <Route path="*" element={<div className="min-h-screen flex items-center justify-center bg-white">404 - Page Not Found</div>} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
