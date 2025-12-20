import { useState } from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext"; // Import ThemeProvider
import Home from "./component/Home";
import SplashScreen from "./component/SplashScreen";
import InstagramLogin from "./component/InstagramLogin";
import ThemeToggle from "./component/ThemeToggle";
import MobileNumberPage from "./component/MobileNumberPage";
import EmailOnboarding from "./component/EmailOnboarding";
import ConfirmationCode from "./component/ConfirmationCode";
import Suggestions from "./component/Suggestions";

function App() {
  const [count, setCount] = useState(0);

  return (
    <ThemeProvider>
      {" "}
      {/* Wrap everything with ThemeProvider */}
      <BrowserRouter>
        {/* ThemeToggle can now use the context */}
        <ThemeToggle />

        <Routes>
          <Route path="/" element={<SplashScreen />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<InstagramLogin />} />
          <Route path="/mobilenumber" element={<MobileNumberPage />} />
          <Route path="/emailsignup" element={<EmailOnboarding />} />
          <Route path="/confirmation" element={<ConfirmationCode />} />
          <Route path="/suggestions" element={<Suggestions />} />
          <Route
            path="*"
            element={
              <div className="min-h-screen flex items-center justify-center bg-white">
                404 - Page Not Found
              </div>
            }
          />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
