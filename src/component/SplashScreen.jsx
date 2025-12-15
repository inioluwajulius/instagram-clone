import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <>
      <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col justify-between items-center select-none transition-colors duration-300">
        {/* Center Instagram Logo */}
        <div className="flex flex-1 items-center justify-center">
          <img
            src="/instagram_logo.png"
            alt="Instagram Logo"
            className="w-24 h-24 animate-scale"
          />
        </div>

        {/* Bottom Meta branding */}
        <div className="mb-10 flex flex-col items-center">
          <span className="text-gray-400 dark:text-gray-500 text-sm mb-1 transition-colors duration-300">from</span>
          <img
            src="meta_logo.png"
            alt="Meta Logo"
            className="mx-auto w-24 h-6 sm:w-28 sm:h-7 md:w-32 md:h-8 mt-4 m-3"
          />
        </div>
      </div>
    </>
  );
};

export default SplashScreen;
