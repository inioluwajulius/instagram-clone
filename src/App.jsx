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
import Explore from "./component/Explore";
import Reels from "./component/Reels";
import Messages from "./component/Messages";
import Notifications from "./component/Notifications";
import Profile from "./component/Profile";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  const [count, setCount] = useState(0);

  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <ThemeToggle />

          <Routes>
            <Route path="/" element={<SplashScreen />} />
            
            {/* Protected Routes */}
            <Route path="/home" element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } />
            <Route path="/explore" element={
              <ProtectedRoute>
                <Explore />
              </ProtectedRoute>
            } />
            <Route path="/reels" element={
              <ProtectedRoute>
                <Reels />
              </ProtectedRoute>
            } />
            <Route path="/messages" element={
              <ProtectedRoute>
                <Messages />
              </ProtectedRoute>
            } />
            <Route path="/notifications" element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
            <Route path="/suggestions" element={
              <ProtectedRoute>
                <Suggestions />
              </ProtectedRoute>
            } />

            {/* Public Auth Routes */}
            <Route path="/login" element={<InstagramLogin />} />
            <Route path="/mobilenumber" element={<MobileNumberPage />} />
            <Route path="/emailsignup" element={<EmailOnboarding />} />
            <Route path="/confirmation" element={<ConfirmationCode />} />
            
            <Route
              path="*"
              element={
                <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 text-black dark:text-white">
                  404 - Page Not Found
                </div>
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
