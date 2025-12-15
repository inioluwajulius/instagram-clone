import { ArrowLeft } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const EmailOnboarding = () => {
  const navigate = useNavigate()
  const [email, setEmail] = React.useState('')

  return (
    <>
        <div className="min-h-screen w-full bg-gradient-to-br from-[#fdf1f6] via-[#eef5ff] to-[#eefaf5] dark:from-gray-800 dark:via-gray-900 dark:to-black flex flex-col transition-colors duration-300">
      {/* Phone container */}
      <div className="w-full max-w-sm px-5 pt-6 pb-10 flex flex-col mx-auto">
        {/* iOS status bar spacer */}
        <div className="h-4" />

        {/* Back arrow */}
         <button onClick={() => navigate('/mobilenumber')} className="mb-4 sm:mb-6 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200" aria-label="Go back">
          <ArrowLeft className="h-5 w-5 sm:h-6 sm:w-6 text-[#262626] dark:text-gray-100" />
        </button>

        {/* Heading */}
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-gray-100 mb-2 transition-colors duration-300">
          What's your email?
        </h1>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed mb-6 transition-colors duration-300">
          Enter the email where you can be contacted. No one will see this on your profile.
        </p>

        {/* Email input */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl border border-gray-300 dark:border-gray-600 px-4 py-3 text-base placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 mb-5 transition-all duration-200"
        />

        {/* Primary button */}
        <button onClick={() => navigate('/confirmation', { state: { email } })} className="w-full rounded-full bg-blue-600 dark:bg-blue-500 text-white py-3 text-base font-semibold mb-4 active:scale-[0.98] transition-all duration-200 hover:bg-blue-700 dark:hover:bg-blue-600" disabled={!email.trim()}>
          Next
        </button>

        {/* Secondary button */}
        <button onClick={() => navigate('/mobilenumber')} className="w-full rounded-full border border-gray-300 dark:border-gray-600 py-3 text-base font-medium text-gray-900 dark:text-gray-100 mb-10 bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200">
          Sign up with mobile number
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

export default EmailOnboarding