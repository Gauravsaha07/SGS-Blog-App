import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { logOutUser } from '../features/auth/authSlice';

function Navbar() {

  const { user } = useSelector(state => state.auth)

  const dispatch = useDispatch()


  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');


  const handleLinkClick = (id) => {
    navigateTo(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl rounded-full border border-white/10 bg-[#070709]/30 backdrop-blur-[24px] shadow-[0_10px_40px_-15px_rgba(255,107,0,0.2)] flex justify-between items-center px-6 md:px-8 py-3.5 z-50 transition-all duration-300">

        {/* Brand Logo */}
        <Link to={"/"}
          className="flex items-center gap-2 group cursor-pointer focus:outline-none"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-accent to-purple-accent flex items-center justify-center shadow-[0_0_15px_rgba(255,107,0,0.3)] group-hover:scale-105 group-hover:rotate-6 transition-all duration-300">
            <span className="material-symbols-outlined text-[18px] text-black font-black">terminal</span>
          </div>
          <span className="font-serif text-xl font-bold tracking-tight text-white group-hover:text-cyan-accent transition-colors duration-300">
            Tech<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-accent to-purple-accent">Culture</span>
          </span>
        </Link>

        {/* Navigation Links - Desktop with sliding pill */}
        <div className="hidden md:flex items-center gap-2 relative bg-black/40 border border-white/5 p-1 rounded-full">
        </div>

        {/* Action Buttons & Expandable Search */}
        <div className="flex items-center gap-3">

          {/* Animated Search Bar */}

          {/* User Auth Buttons */}
          <div className="hidden sm:flex items-center gap-2">

            {
              !user && (
                <>
                  <Link to={"/register"}
                    className="px-5 py-2 rounded-full border border-white/10 hover:bg-white/5 font-mono text-xs uppercase tracking-wider text-[#dee2ec] hover:text-white active:scale-95 transition-all cursor-pointer focus:outline-none"
                  >
                    Register
                  </Link>

                  <Link to={"/login"}
                    className="bg-cyan-accent/10 border border-cyan-accent/35 text-cyan-accent hover:bg-cyan-accent hover:text-[#070709] font-mono text-xs uppercase tracking-widest px-5 py-2 rounded-full active:scale-95 transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(255,107,0,0.15)] hover:shadow-[0_0_25px_rgba(255,107,0,0.35)] focus:outline-none font-bold"
                  >
                    Login
                  </Link>
                </>
              )
            }
            {
              user && (
                <>

                  <div className={`mx-12 relative flex items-center transition-all duration-300 ${searchOpen ? 'w-40 md:w-56' : 'w-9'}`}>
                    {user.name}
                  </div>

                  <Link to={"/write"}
                    className="bg-blue-accent/10 border border-blue-accent/35 text-blue-accent hover:bg-blue-accent hover:text-white font-mono text-xs uppercase tracking-widest px-5 py-2 rounded-full active:scale-95 transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(255,107,0,0.15)] hover:shadow-[0_0_25px_rgba(255,107,0,0.35)] focus:outline-none font-bold"
                  >
                    Write Blog
                  </Link>
                  <button
                    onClick={() => dispatch(logOutUser())}
                    className="bg-red-500 border border-red-accent/35 text-red-accent hover:bg-red-600 hover:text-red-200 font-mono text-xs uppercase tracking-widest px-5 py-2 rounded-full active:scale-95 transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(255,107,0,0.15)] hover:shadow-[0_0_25px_rgba(255,107,0,0.35)] focus:outline-none font-bold"
                  >
                    Log Out
                  </button>
                </>
              )
            }

          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center p-2 rounded-full hover:bg-white/5 text-[#dee2ec]/80 hover:text-cyan-accent transition-colors cursor-pointer focus:outline-none"
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>

        </div>
      </nav>

      {/* Responsive Glass Mobile Menu Drawer Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#070709]/80 backdrop-blur-2xl transition-all duration-500 md:hidden ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8 px-6">
          <div className="flex flex-col items-center gap-2 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-accent to-purple-accent flex items-center justify-center shadow-[0_0_20px_rgba(255,107,0,0.3)]">
              <span className="material-symbols-outlined text-[24px] text-black font-black">terminal</span>
            </div>
            <span className="font-serif text-3xl font-bold tracking-tight text-white">
              Tech<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-accent to-purple-accent">Culture</span>
            </span>
          </div>

          {/* {links.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`font-serif text-2xl tracking-wide relative px-6 py-2 cursor-pointer transition-colors duration-300 focus:outline-none ${
                  isActive ? 'text-cyan-accent font-bold scale-110' : 'text-[#dee2ec]/60 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-cyan-accent to-purple-accent rounded-full shadow-[0_0_10px_rgba(255,107,0,0.5)]" />
                )}
              </button>
            );
          })} */}

          <div className="w-full max-w-[200px] h-[1px] bg-white/10 my-4" />

          {/* Mobile Auth Buttons */}
          <div className="flex flex-col gap-4 w-full max-w-[280px]">
            <Link to={"/login"}

              className={`w-full py-3.5 rounded-full font-mono text-xs uppercase tracking-widest text-center cursor-pointer transition-all duration-300 'bg-gradient-to-r from-cyan-accent to-purple-accent text-[#070709] font-bold shadow-[0_0_20px_rgba(255,107,0,0.2)]' }`}
            >
              Sign In
            </Link>

            <Link to={"/register"}

              className={`w-full py-3.5 rounded-full font-mono text-xs uppercase tracking-widest text-center cursor-pointer transition-all duration-300 border border-cyan-accent bg-cyan-accent/10 text-cyan-accent'
                }`}
            >
              Create Account
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
