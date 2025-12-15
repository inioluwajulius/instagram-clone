import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import OtpInput from './OtpInput'

const ConfirmationCode = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const contact = location.state?.email || location.state?.phone || 'your contact'
    const isEmail = !!location.state?.email
    const [otpComplete, setOtpComplete] = React.useState(false)
    const [otpCode, setOtpCode] = React.useState('')
    const handleOtpComplete = async (code) => {
        console.log("OTP Complete:", code);
        setOtpCode(code)
        setOtpComplete(true)
        // auto submit / verify here
    };

    const sendOtp = async (contact, isEmail) => {
        try {
            const endpoint = isEmail ? '/api/send-email-otp' : '/api/send-sms-otp';
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ contact }),
            });
            const result = await response.json();
            if (result.success) {
                alert(`OTP sent to your ${isEmail ? 'email' : 'phone'}`);
            } else {
                alert('Failed to send OTP. Please try again.');
            }
        } catch (error) {
            console.error('Error sending OTP:', error);
            alert('Error sending OTP. Please check your connection.');
        }
    };

    React.useEffect(() => {
        if (contact !== 'your contact') {
            sendOtp(contact, isEmail);
        }
    }, [contact, isEmail]);
  return (
    <>
    <div className="min-h-screen w-full bg-gradient-to-br from-[#fdf1f6] via-[#eef5ff] to-[#eefaf5] dark:from-gray-800 dark:via-gray-900 dark:to-black flex flex-col transition-colors duration-300 flex flex-col">

      {/* Container for centering */}
      <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">

        {/* Back arrow */}
        <button onClick={() => navigate('/emailsignup')} className="self-start mb-4 sm:mb-6 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200" aria-label="Go back">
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

        <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-[#262626] dark:text-gray-100 mb-3 transition-colors duration-300">
          Enter the confirmation code
        </h1>

        <p className="text-sm sm:text-base text-[#262626] dark:text-gray-300 opacity-80 mb-6 sm:mb-8 transition-colors duration-300">
          Enter the 6-digit code we sent to {isEmail ? 'your email' : 'your phone number'} {contact}.
        </p>

        {/* OTP INPUT */}
        <OtpInput onSubmit={handleOtpComplete} />

        {/* Buttons */}
        <button
          onClick={() => otpComplete && navigate('/home')} // Navigate to home on success
          className="mt-4 sm:mt-6 w-full h-12 sm:h-14 rounded-full bg-[#1877f2] dark:bg-blue-600 text-white text-sm sm:text-base font-semibold hover:bg-[#166fe5] dark:hover:bg-blue-700 active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!otpComplete}
        >
          {otpComplete ? 'Next' : 'Enter Code'}
        </button>

        <button
          onClick={() => sendOtp(contact, isEmail)}
          className="mt-3 sm:mt-4 w-full h-12 sm:h-14 rounded-full border border-[#ccd6e0] dark:border-gray-600 text-[#262626] dark:text-gray-100 text-sm sm:text-base font-semibold bg-transparent hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200"
        >
          I didn’t get the code
        </button>
      </div>

      {/* Bottom spacing */}
      <div className="h-8 sm:h-10 lg:h-12" />
    </div>
    </>
  )
}

export default ConfirmationCode