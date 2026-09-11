import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import LoadingScreen from '../components/LoadingScreen';
import { registerUser } from '../features/auth/authSlice';

function Register({ navigateTo }) {



  const { user, isError, message, isLoading } = useSelector(state => state.auth)

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  })

  const { name, email, password, confirmPassword } = formData

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      toast.error('Passwords Do Not Match!')
      return;
    }
    dispatch(registerUser({ name, email, password }))
  }

  // Interactive mouse spotlight states
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  // Simulated registration multi-stage states
  const [regStatus, setRegStatus] = useState('idle'); // idle, creating, hashing, verifying, success

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };


  useEffect(() => {
    if (user) {
      navigate("/")
    }

    if (isError && message) {
      toast.error(message)
    }


  }, [user, isError, message])

  if (isLoading) {
    return (
      <LoadingScreen loadingMessage='Creating Your Account...' />
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center pt-28 pb-12 px-6 relative overflow-hidden">
      {/* Background Aurora Decorative Glows */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-purple-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-cyan-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-[500px] animate-fade-in-up">
        {/* Interactive Spot-Lit Glass Card */}
        <div
          className="glass-panel rounded-[28px] p-8 md:p-10 relative overflow-hidden border-white/10 shadow-2xl bg-[#0d0d0f]/60"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {/* Form Content */}
          <div className="relative z-10 space-y-6">
            <div className="text-center space-y-2">
              <h1 className="font-serif text-3xl font-bold text-white tracking-tight">Create Account</h1>
              <p className="font-sans text-xs text-[#dee2ec]/65">Join the TechCulture editorial digital frontier</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="font-mono text-[10px] uppercase tracking-widest text-[#dee2ec]/60 ml-1">
                  Full Name
                </label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#dee2ec]/40 group-focus-within:text-cyan-accent transition-colors text-[18px]">
                    person
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    name='name'
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-[#050507]/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-[#dee2ec] focus:outline-none focus:ring-2 focus:ring-cyan-accent focus:border-transparent placeholder:text-[#dee2ec]/20 transition-all duration-300 glow-input"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="font-mono text-[10px] uppercase tracking-widest text-[#dee2ec]/60 ml-1">
                  Email Address
                </label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#dee2ec]/40 group-focus-within:text-cyan-accent transition-colors text-[18px]">
                    alternate_email
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    name='email'
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full bg-[#050507]/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-[#dee2ec] focus:outline-none focus:ring-2 focus:ring-cyan-accent focus:border-transparent placeholder:text-[#dee2ec]/20 transition-all duration-300 glow-input"
                  />
                </div>
              </div>

              {/* Password Fields Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Password */}
                <div className="space-y-1.5">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[#dee2ec]/60 ml-1">
                    Password
                  </label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#dee2ec]/40 group-focus-within:text-purple-accent transition-colors text-[18px]">
                      lock
                    </span>
                    <input
                      type="password"
                      required
                      value={password}
                      name='password'
                      onChange={handleChange}
                      placeholder="••••••••"
                      className="w-full bg-[#050507]/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-[#dee2ec] focus:outline-none focus:ring-2 focus:ring-purple-accent focus:border-transparent placeholder:text-[#dee2ec]/20 transition-all duration-300 glow-input"
                    />
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-1.5">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[#dee2ec]/60 ml-1">
                    Confirm
                  </label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#dee2ec]/40 group-focus-within:text-purple-accent transition-colors text-[18px]">
                      verified_user
                    </span>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      name='confirmPassword'
                      onChange={handleChange}
                      placeholder="••••••••"
                      className="w-full bg-[#050507]/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-[#dee2ec] focus:outline-none focus:ring-2 focus:ring-purple-accent focus:border-transparent placeholder:text-[#dee2ec]/20 transition-all duration-300 glow-input"
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-accent via-purple-accent to-rose-accent text-black py-3.5 rounded-xl font-serif font-bold text-base hover:brightness-110 active:scale-95 transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(255,107,0,0.15)] focus:outline-none"
              >
                Sign Up
              </button>
            </form>

            {/* Separator */}
            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-white/5"></div>
              <span className="flex-shrink mx-3 text-[#dee2ec]/30 font-mono text-[9px] uppercase tracking-widest">
                or sign up with
              </span>
              <div className="flex-grow border-t border-white/5"></div>
            </div>

            {/* Social Logins */}
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => navigateTo('home')}
                className="flex items-center justify-center gap-2 bg-[#0f141b]/40 border border-white/5 hover:border-white/10 rounded-xl py-2.5 px-4 hover:bg-white/5 transition-all duration-200 active:scale-95 cursor-pointer focus:outline-none"
              >
                <span className="material-symbols-outlined text-[18px] text-[#dee2ec]/60">cloud</span>
                <span className="font-mono text-xs text-white">Google</span>
              </button>

              <button
                onClick={() => navigateTo('home')}
                className="flex items-center justify-center gap-2 bg-[#0f141b]/40 border border-white/5 hover:border-white/10 rounded-xl py-2.5 px-4 hover:bg-white/5 transition-all duration-200 active:scale-95 cursor-pointer focus:outline-none"
              >
                <span className="material-symbols-outlined text-[18px] text-[#dee2ec]/60">terminal</span>
                <span className="font-mono text-xs text-white">GitHub</span>
              </button>
            </div>

            {/* Login Link */}
            <div className="text-center">
              <p className="font-sans text-xs text-[#dee2ec]/50">
                Already have an account?{' '}
                <button
                  onClick={() => navigateTo('login')}
                  className="text-purple-accent font-bold hover:underline decoration-purple-accent/40 underline-offset-4 cursor-pointer focus:outline-none"
                >
                  Sign In
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
