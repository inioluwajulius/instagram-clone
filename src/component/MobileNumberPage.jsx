import React from 'react'
import { useTheme } from '../context/ThemeContext'
import { useNavigate } from 'react-router-dom'

const MobileNumberPage = () => {
    const [phone, setPhone] = React.useState('')
    const { isDark } = useTheme()
    const navigate = useNavigate()
  return (
    <>
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#fdf1f6] via-[#eef5ff] to-[#eefaf5] dark:from-gray-800 dark:via-gray-900 dark:to-black transition-colors duration-300">

      {/* Top section */}
      <div className="px-4 sm:px-6 md:px-8 pt-4 sm:pt-6 max-w-md mx-auto w-full">

        {/* Back arrow */}
        <button onClick={() => navigate('/login')} className="mb-4 sm:mb-6 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200" aria-label="Go back">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 sm:h-6 sm:w-6 text-[#262626] dark:text-gray-100"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Title */}
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#262626] dark:text-gray-100 leading-tight mb-3 transition-colors duration-300">
          What's your mobile number?
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-base text-[#262626] dark:text-gray-300 opacity-80 leading-6 mb-4 sm:mb-6 transition-colors duration-300">
          Enter the mobile number where you can be contacted. No one will see this on your profile.
        </p>

        {/* Input */}
        <input
          type="tel"
          placeholder="Mobile number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full h-12 sm:h-14 px-4 rounded-xl border border-[#dbdbdb] dark:border-gray-600 bg-white dark:bg-gray-800 text-sm sm:text-base text-[#262626] dark:text-gray-100
          placeholder:text-[#8e8e8e] dark:placeholder:text-gray-400 focus:outline-none focus:border-[#a8a8a8] dark:focus:border-gray-500 focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 transition-all duration-200"
          aria-label="Mobile number"
        />

        {/* Helper text */}
        <p className="mt-3 text-xs sm:text-sm text-[#262626] dark:text-gray-400 opacity-70 leading-5 transition-colors duration-300">
          You may receive WhatsApp and SMS notifications from us for security and login purposes.
        </p>

        {/* Next button */}
        <button
        onClick={() => navigate('/confirmation', { state: { phone } })}
          className="mt-4 sm:mt-6 w-full h-12 sm:h-14 rounded-full bg-[#1877f2] dark:bg-blue-600 text-white text-sm sm:text-base font-semibold hover:bg-[#166fe5] dark:hover:bg-blue-700 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!phone.trim()}
          aria-label="Next"
        >
          Next
        </button>

        {/* Email signup */}
        <button onClick={() => navigate('/emailsignup')} className="mt-3 sm:mt-4 w-full h-12 sm:h-14 rounded-full border border-[#ccd6e0] dark:border-gray-600 text-[#262626] dark:text-gray-100
          text-sm sm:text-base font-semibold bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
          aria-label="Sign up with email"
        >
          Sign up with email
        </button>
      </div>

      {/* Bottom link */}
      <div className="mt-auto pb-4 sm:pb-6 flex justify-center max-w-md mx-auto w-full">
        <button className="text-[#1877f2] dark:text-blue-400 text-sm sm:text-base font-medium hover:underline transition-colors duration-200" aria-label="I already have an account">
          I already have an account
        </button>
      </div>
    </div>
    </>
  )
}

export default MobileNumberPage