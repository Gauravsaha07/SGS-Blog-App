import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import LoadingScreen from '../components/loadingScreen';
import { loginUser } from '../features/auth/authSlice';

function Login({ navigateTo }) {

  const [showPassword , setShowPassword] = useState(false)

  const { user, isError, message, isLoading } = useSelector(state => state.auth)
  const navigate = useNavigate()

  const dispatch = useDispatch()

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  const { email, password } = formData

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(loginUser(formData))
  }


  // Interactive mouse spotlight states
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);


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
      <LoadingScreen loadingMessage='Authenticating...' />
    )
  }


  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6 relative overflow-hidden">
      {/* Background Aurora Glow */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-cyan-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-purple-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md animate-fade-in-up">
        {/* Interactive Spot-Lit Glass Card */}
        <div
          className="glass-panel rounded-[28px] p-8 md:p-10 relative overflow-hidden border-white/10 shadow-2xl bg-[#0d0d0f]/60"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >


          {/* Form Content */}
          <div className="relative z-10 space-y-8">
            <div className="text-center space-y-2">
              <h1 className="font-serif text-3xl font-bold text-white tracking-tight">Welcome Back</h1>
              <p className="font-sans text-xs text-[#dee2ec]/65">Sign in to your TechCulture node credentials</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Address */}
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest text-[#dee2ec]/60 ml-1">
                  Email Address
                </label>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#dee2ec]/40 group-focus-within:text-cyan-accent transition-colors text-[20px]">
                    alternate_email
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    name='email'
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="w-full bg-[#050507]/40 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-sm text-[#dee2ec] focus:outline-none focus:ring-2 focus:ring-cyan-accent focus:border-transparent placeholder:text-[#dee2ec]/20 transition-all duration-300 glow-input"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="font-mono text-[10px] uppercase tracking-widest text-[#dee2ec]/60">
                    Password
                  </label>
                  <a href="#" onClick={(e) => { e.preventDefault(); alert("Mock Action: Reset password links dispatched."); }} className="font-mono text-[9px] text-purple-accent hover:text-cyan-accent transition-colors">
                    Forgot Password?
                  </a>
                </div>
                <div className="relative group">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#dee2ec]/40 group-focus-within:text-purple-accent transition-colors text-[20px]">
                    lock
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    name='password'
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full bg-[#050507]/40 border border-white/10 rounded-xl py-3.5 pl-12 pr-12 text-sm text-[#dee2ec] focus:outline-none focus:ring-2 focus:ring-purple-accent focus:border-transparent placeholder:text-[#dee2ec]/20 transition-all duration-300 glow-input"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#dee2ec]/40 hover:text-white transition-colors cursor-pointer focus:outline-none"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center gap-2 py-1">
                <input
                  type="checkbox"
                  id="remember"
                  className="rounded bg-black/40 border-white/10 text-cyan-accent focus:ring-0 focus:ring-offset-0 w-4 h-4 cursor-pointer"
                />
                <label htmlFor="remember" className="font-sans text-xs text-[#dee2ec]/60 cursor-pointer select-none">
                  Remember my credentials
                </label>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-accent to-purple-accent text-black py-3.5 rounded-xl font-serif font-bold text-base hover:brightness-110 active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(255,107,0,0.15)] cursor-pointer focus:outline-none"
              >
                Sign In
              </button>
            </form>

            {/* Separator */}
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-white/5"></div>
              <span className="flex-shrink mx-4 text-[#dee2ec]/30 font-mono text-[9px] uppercase tracking-widest">
                or authenticate with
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

            {/* Register Link */}
            <div className="text-center pt-2">
              <p className="font-sans text-xs text-[#dee2ec]/50">
                Don't have an account?{' '}
                <button
                  onClick={() => navigateTo('register')}
                  className="text-cyan-accent font-bold hover:underline decoration-cyan-accent/40 underline-offset-4 cursor-pointer focus:outline-none"
                >
                  Register Here
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
