import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, EyeOff } from 'lucide-react'
import { supabase } from '../lib/supabase'

const InstagramLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError('');
      // Sign in using email for Supabase auth
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: username,
        password: password,
      });

      if (signInError) throw signInError;
      
      navigate('/home');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background relative overflow-hidden">
      {/* Dynamic Background Effects */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '2s' }} />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-[400px] z-10 px-6"
      >
        <div className="glassmorphism rounded-3xl p-8 md:p-10 border border-white/10 shadow-glass flex flex-col items-center">
          
          <h1 className="text-4xl font-bold italic tracking-tighter bg-clip-text text-transparent bg-insta-gradient mb-8">
            Instagram
          </h1>

          <div className="w-full space-y-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Phone number, username, or email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-14 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-14 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && (
              <div className="text-red-500 text-12 text-center mt-2">{error}</div>
            )}

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleLogin}
              disabled={loading}
              className="w-full rounded-xl bg-primary py-3.5 text-white font-bold hover:bg-opacity-90 transition-all shadow-neon mt-2 disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Log In'}
            </motion.button>

            <div className="flex items-center justify-between my-6">
              <div className="h-[1px] flex-1 bg-white/10" />
              <span className="px-4 text-12 font-semibold text-gray-500 uppercase">OR</span>
              <div className="h-[1px] flex-1 bg-white/10" />
            </div>

            <button className="w-full flex justify-center items-center gap-2 text-secondary font-semibold hover:text-white transition-colors text-14">
              <span>Log in with Facebook</span>
            </button>

            <div className="text-center mt-4">
              <a href="#" className="text-12 text-gray-400 hover:text-white transition-colors">
                Forgot password?
              </a>
            </div>
          </div>
        </div>

        <div className="glassmorphism rounded-2xl p-6 mt-6 border border-white/10 text-center">
          <p className="text-14 text-gray-400">
            Don't have an account?{' '}
            <button onClick={() => navigate('/mobilenumber')} className="text-primary font-bold hover:underline">
              Sign up
            </button>
          </p>
        </div>

        <div className="mt-10 text-center flex flex-col items-center gap-4">
          <p className="text-14 text-gray-500">Get the app.</p>
          <div className="flex gap-4">
            <div className="h-10 w-32 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center text-12 font-bold text-white cursor-pointer hover:bg-white/10 transition-colors">
              App Store
            </div>
            <div className="h-10 w-32 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center text-12 font-bold text-white cursor-pointer hover:bg-white/10 transition-colors">
              Google Play
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default InstagramLogin