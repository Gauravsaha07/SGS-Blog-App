import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Write from './pages/Write';
import Login from './pages/Login';
import Register from './pages/Register';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import BlogPage from './pages/BlogPage';

function App() {

  return (
    <Router>
      <div className="min-h-screen bg-[#050507] text-[#dee2ec] flex flex-col font-sans relative selection:bg-cyan-accent/25 selection:text-cyan-accent antialiased aurora-mesh">
        {/* Absolute Ambient Background Particles */}
        <div className="absolute inset-0 noise-overlay z-0"></div>

        {/* Sticky Premium frosted-glass navbar */}
        <Navbar />

        {/* Main Page Layout Wrapper */}
        <div className="flex-grow z-10">

          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='/write' element={<Write />} />
            <Route path='/blog/:id' element={<BlogPage />} />
          </Routes>


        </div>
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
