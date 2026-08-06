import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import LoadingScreen from '../components/LoadingScreen';
import { fetchBlogs } from '../features/blog/blogSlice';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

// Reusable card component implementing reactive cursor-following radial spotlight reflections
function CardWithSpotlight({ children, className = '', hoverGlowColor = 'rgba(255, 107, 0, 0.15)', ...props }) {


  //  const {isLoading} = useSelector(state => state.auth)


  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <div
      className={`glass-panel relative overflow-hidden group ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      {...props}
    >
      {isHovering && (
        <div
          className="absolute pointer-events-none w-56 h-56 rounded-full blur-[45px] z-0 transition-transform duration-75"
          style={{
            backgroundColor: hoverGlowColor,
            left: `${mousePos.x - 112}px`,
            top: `${mousePos.y - 112}px`,
          }}
        />
      )}
      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}

function Home({ navigateTo }) {



  const { blogs, blogLoading, blogSuccess, blogError, blogErrorMessage } = useSelector(state => state.blog)
  const dispatch = useDispatch();
  console.log("blogs: ",blogs)
  console.log("blogLoading: ", blogLoading);
  console.log("blogError: ",blogError)
  // 1. Initial Fetch (Firse tabhi chalega jab dispatch ready ho)
  useEffect(() => {
    dispatch(fetchBlogs())
  }, [dispatch])

  // 2. Separate Toast Error Handler
  useEffect(() => {
    if (blogError && blogErrorMessage) {
      toast.error(blogErrorMessage)
    }
  }, [blogError, blogErrorMessage])

  // useEffect(() => {
  //   dispatch(fetchBlogs())

  //   if (blogError && blogErrorMessage) {
  //     toast.error(blogErrorMessage)
  //   }


  // }, [blogError, blogErrorMessage])


  if (blogLoading) {
    return (
      <LoadingScreen loadingMessage='Loading SGS Blogs...' />
    )
  }

  return (
    <div className="relative pt-32 w-full overflow-hidden">
      {/* Aurora Radial Ambient Glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-tr from-cyan-accent/10 via-purple-accent/5 to-rose-accent/10 blur-[130px] rounded-full z-0 pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative px-6 md:px-16 max-w-7xl mx-auto py-12 md:py-20 z-10 text-center space-y-8">

        {/* Animated Headline Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-cyan-accent/35 bg-cyan-accent/10 text-cyan-accent animate-pulse font-mono text-[10px] uppercase tracking-widest shadow-[0_0_15px_rgba(255,107,0,0.15)]">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent"></span>
          Deciphering Silicon &amp; Soul
        </div>

        {/* Modern Typography with proper hierarchy & spacing */}
        <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight text-white leading-[1.05] max-w-5xl mx-auto animate-fade-in-up">
          Where Logic <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-accent via-purple-accent to-rose-accent filter drop-shadow-[0_0_20px_rgba(255,107,0,0.15)]">
            Meets Creativity
          </span>
        </h1>

        <p className="font-sans text-[#dee2ec]/75 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-100">
          A premium space-dark blog exploring low-level code safety, responsive typography, organic user interfaces, and the cultural shifts rewriting the digital landscape.
        </p>

        {/* Dynamic call to action buttons with hover scaling & glow effects */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6 animate-fade-in-up delay-200">
          <button
            onClick={() => navigateTo('write')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-cyan-accent to-purple-accent text-black font-mono text-xs uppercase tracking-widest font-bold shadow-[0_0_25px_rgba(255,107,0,0.3)] hover:shadow-[0_0_35px_rgba(255,107,0,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer focus:outline-none"
          >
            Compose Node
          </button>

          <a
            href="#featured"
            className="w-full sm:w-auto text-center px-8 py-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 font-mono text-xs uppercase tracking-widest transition-all hover:scale-105 active:scale-95 cursor-pointer focus:outline-none"
          >
            Explore Feed
          </a>
        </div>
      </section>

      {/* Featured Narratives Section with scroll animation styling */}
      <section id="featured" className="px-6 md:px-16 max-w-7xl mx-auto py-16 z-10 animate-fade-in-up delay-300">
        <div className="flex justify-between items-end border-b border-white/10 pb-4 mb-8">
          <h2 className="font-serif text-3xl md:text-4xl text-white font-bold">
            Featured <span className="text-cyan-accent italic font-normal">Narratives</span>
          </h2>
          <span className="font-mono text-[10px] text-[#dee2ec]/40 uppercase tracking-widest hidden sm:inline-flex items-center gap-1">
            Swipe to explore <span className="material-symbols-outlined text-[12px] animate-bounce">arrow_forward</span>
          </span>
        </div>

        {/* Horizontally Scrollable Featured Row */}
        <div className="flex overflow-x-auto gap-6 pb-6 pt-2 scrollbar-thin scrollbar-thumb-cyan-accent/20 snap-x snap-mandatory">
          {blogs.map((post) => (
            <Link
              key={post._id}
              to={`/blog/${post._id}`}
              className="min-w-[290px] sm:min-w-[380px] md:min-w-[420px] snap-start glass-panel rounded-3xl overflow-hidden group relative flex flex-col justify-between h-[430px] tilt-card border-white/10 bg-[#0d0d0f]/60"
            >
              {/* Visual geometric overlay pattern */}
              <div className={`h-48 relative w-full overflow-hidden`}>
                <div className="noise-overlay absolute inset-0"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* {post.title} */}
                </div>
                <span className="absolute top-4 left-4 font-mono text-[9px] tracking-widest uppercase bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-white">
                  {post.author}
                </span>
              </div>

              {/* Card Contents */}
              <div className="p-6 md:p-8 flex-grow flex flex-col justify-between relative z-10">
                <div className="space-y-3">
                  <h3 className="font-serif text-lg sm:text-2xl text-white group-hover:text-cyan-accent transition-colors duration-300 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#dee2ec]/65 line-clamp-3 leading-relaxed">
                    {post.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-accent/20 to-purple-accent/20 border border-white/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-[16px] text-cyan-accent">editor_choice</span>
                    </div>
                    <span className="font-mono text-xs text-white/90">{post.author}</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#dee2ec]/40">{new Date(post.createdAt).toLocaleDateString('en-IN')}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer Section */}
      <footer className="w-full mt-20 border-t border-white/5 bg-[#070709]/60 backdrop-blur-md z-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 px-6 md:px-16 py-16 max-w-7xl mx-auto">
          <div className="space-y-6 col-span-1 md:col-span-1">
            <span className="font-serif text-2xl font-bold text-white">
              Tech<span className="text-cyan-accent">Culture</span>
            </span>
            <p className="font-sans text-xs text-[#dee2ec]/50 leading-relaxed">
              Deciphering the digital algorithms of society since 2026. Critical thinking optimized for a high-velocity world.
            </p>
          </div>

          <div className="space-y-4">
            <h5 className="font-mono text-xs uppercase tracking-widest text-cyan-accent font-bold">Channels</h5>
            <ul className="space-y-2.5">
              {['Technology', 'Culture', 'AI & Ethics', 'Visual Arts'].map((item) => (
                <li key={item}>
                  <a href="#" className="font-sans text-xs text-[#dee2ec]/65 hover:text-cyan-accent transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-mono text-xs uppercase tracking-widest text-cyan-accent font-bold">Platform</h5>
            <ul className="space-y-2.5">
              {['Manifesto', 'API Docs', 'Write Guide', 'Node Status'].map((item) => (
                <li key={item}>
                  <a href="#" className="font-sans text-xs text-[#dee2ec]/65 hover:text-cyan-accent transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="font-mono text-xs uppercase tracking-widest text-cyan-accent font-bold">Follow</h5>
            <ul className="space-y-2.5">
              {['Twitter / X', 'GitHub', 'LinkedIn', 'Substack'].map((item) => (
                <li key={item}>
                  <a href="#" className="font-sans text-xs text-[#dee2ec]/65 hover:text-cyan-accent transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 py-8 text-center px-6">
          <p className="font-mono text-xs text-[#dee2ec]/30">
            © 2026 TechCulture Digital Publishing. Designed for Visionaries.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Home;
