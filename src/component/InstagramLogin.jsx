import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const InstagramLogin = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
  return (
    <>
      <div className="min-h-screen w-full flex flex-col bg-gradient-to-br from-pink-200 via-white-100 to-blue-200 dark:from-gray-800 dark:via-gray-900 dark:to-black transition-colors duration-300">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-sm px-6">
            
            {/* Instagram Logo */}
           
             <div className="flex flex-1 items-center justify-center">
              <img
                src="/instagram_logo.png"
                alt="Instagram Logo"
                className="w-24 h-24 mb-10 animate-scale"
              />
            </div>

            {/* Login Form */}
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Username, email or mobile number"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-4 py-3 text-sm placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-black dark:text-white transition-colors duration-300"
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-4 py-3 text-sm placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-black dark:text-white transition-colors duration-300"
              />

              <button onClick={() => navigate('/home')} className="w-full rounded-full bg-blue-600 dark:bg-blue-500 py-3 text-white font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors duration-300">
                Log in
              </button>

              <div className="text-center">
                <a href="#" className="text-sm text-gray-700 dark:text-gray-300 hover:underline transition-colors duration-300">
                  Forgot password?
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="w-full max-w-sm mx-auto px-6 py-4">
          {/* Create Account */}
          <div className="mt-7">
            <button onClick={() => navigate('/mobilenumber')} className="w-full rounded-full border border-blue-600 dark:border-blue-500 py-3 text-blue-600 dark:text-blue-400 font-semibold hover:bg-blue-50 dark:hover:bg-blue-900 transition-colors duration-300">
              Create new account
            </button>
          </div>

          {/* Meta Footer */}
          <div className="mt-10 flex justify-center items-center gap-2 text-gray-500 dark:text-gray-400 text-sm transition-colors duration-300">
            <span className="font-semibold">∞</span>
            <span>Meta</span>
          </div>
        </footer>
      </div>
    </>
  )
}

export default InstagramLogin