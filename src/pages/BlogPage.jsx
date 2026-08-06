import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { editBlog, fetchBlog, removeBlog } from '../features/blog/blogSlice'
import { useNavigate, useParams } from 'react-router-dom'
import LoadingScreen from '../components/LoadingScreen'
import toast from 'react-hot-toast'

const BlogPage = () => {

    const { user } = useSelector(state => state.auth)
    const { blog, blogLoading, blogSuccess, blogError, blogErrorMessage } = useSelector(state => state.blog)
console.log("blog getting from blog:",blog)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { id } = useParams()

    // console.log(id ,"id")

    const handleEdit = (blog) => {
        dispatch(editBlog(blog))
        navigate("/write")
    }

    const handleRemove = (id) => {
        dispatch(removeBlog(id))
        navigate("/")
        // toast.success{"SGS Blog Removed"}
    }

    // useEffect(() => {
    //     dispatch(fetchBlog(id))

    //     if (blogError && blogErrorMessage) {
    //         toast.error(blogErrorMessage)
    //     }

    // }, [id, blogError, blogErrorMessage])

    // 1. Fetch single blog on ID change
    useEffect(() => {
        if (id) {
            dispatch(fetchBlog(id))
        }
    }, [id, dispatch])

    // 2. Separate Toast Error Handler
    useEffect(() => {
        if (blogError && blogErrorMessage) {
            toast.error(blogErrorMessage)
        }
    }, [blogError, blogErrorMessage])

    //    useEffect(() => {
    //     if (id) {
    //         dispatch(fetchBlog(id));
    //     }
    // }, [id, dispatch]);

    // useEffect(() => {
    //     if (blogError && blogErrorMessage) {
    //         toast.error(blogErrorMessage);
    //     }

    //     if (edit?.isEdit) {
    //         setFormData(edit.blog);
    //     }
    // }, [blogError, blogErrorMessage, edit]);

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
            <section className="relative px-6 md:px-16 max-w-7xl mx-auto py-12 md:py-20 z-10 text-left space-y-8">

                {/* Modern Typography with proper hierarchy & spacing */}
                <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight text-white leading-[1.05] mx-auto animate-fade-in-up">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-accent via-purple-accent to-rose-accent filter drop-shadow-[0_0_20px_rgba(255,107,0,0.15)]">
                        {blog.title}
                    </span>
                </h1>

                <p className="font-sans text-[#dee2ec]/75 text-base sm:text-lg md:text-left mx-auto leading-relaxed animate-fade-in-up delay-100">
                    {blog.description}
                </p>

                <p className="font-sans text-[#dee2ec]/75 text-xs md:text-left mx-auto leading-relaxed animate-fade-in-up delay-100">
                    {blog.author}
                </p>

                <p className="font-sans text-[#dee2ec]/75 text-xs md:text-left leading-relaxed animate-fade-in-up delay-100">
                    {new Date(blog.createdAt).toLocaleDateString()}
                </p>

                {
                    user && blog.user === user._id && (
                        <>
                            <button
                                onClick={() => handleEdit(blog)}
                                className="mx-4 bg-yellow-500 border border-yellow-accent/35 text-yellow-accent hover:bg-yellow-600 hover:text-yellow-200 font-mono text-xs uppercase tracking-widest px-5 py-2 rounded-full active:scale-95 transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(255,107,0,0.15)] hover:shadow-[0_0_25px_rgba(255,107,0,0.35)] focus:outline-none font-bold"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => handleRemove(id)}
                                className="bg-red-500 border border-red-accent/35 text-red-accent hover:bg-red-600 hover:text-red-200 font-mono text-xs uppercase tracking-widest px-5 py-2 rounded-full active:scale-95 transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(255,107,0,0.15)] hover:shadow-[0_0_25px_rgba(255,107,0,0.35)] focus:outline-none font-bold"
                            >
                                Delete
                            </button>
                        </>
                    )
                }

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
    )
}

export default BlogPage
