import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createBlog, updateBlog } from '../features/blog/blogSlice';
import toast from 'react-hot-toast';
import LoadingScreen from '../components/LoadingScreen';

function Write({ navigateTo }) {


  const { user } = useSelector(state => state.auth)
  const { blog, edit, blogSuccess, blogError, blogErrorMessage, blogLoading } = useSelector(state => state.blog)


  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    author: ""
  })

  const { title, description, author } = formData

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()


    if (!edit.isEdit) {
      dispatch(createBlog(formData))
      toast.success("SGS Added Your Blog")
    } else {
      dispatch(updateBlog({ id: edit.blog._id, updatedData: formData }))
      toast.success("SGS Blog Updated Successfully")
    }
    navigate("/")
  }

  useEffect(() => {
    if (!user) {
      navigate("/login")
    }

    if (blogError && blogErrorMessage)
      toast.error(blogErrorMessage)

    if (edit.isEdit) {
      setFormData(edit.blog)
    }

  }, [user, blogError, blogErrorMessage, blog, blogSuccess, edit])


  if (blogLoading) {
    return (
      <LoadingScreen loadingMessage='Creating SGS Blog...' />
    )
  }


  return (
    <div className="relative pt-32 pb-20 px-6 md:px-16 max-w-7xl mx-auto z-10 w-full animate-fade-in-up">
      {/* Aurora Ambient Decorative Glow */}
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-purple-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-cyan-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">

        {/* Editor Canvas Column */}
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-4">

            {/* Title Input with custom sliding bottom border highlight */}
            <div className="relative w-full border-b border-white/10 group focus-within:border-cyan-accent transition-colors duration-300">
              <input
                type="text"
                value={title}
                name='title'
                onChange={handleChange}
                placeholder="Enter your story title..."
                className="w-full bg-transparent border-none text-white text-4xl md:text-5xl font-serif font-bold placeholder:text-white/20 focus:ring-0 focus:outline-none py-3 transition-all duration-300"
              />
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-accent to-purple-accent group-focus-within:w-full transition-all duration-500" />
            </div>

            {/* Rich Text Editor Mock Canvas */}
            <div className="glass-panel p-5 sm:p-6 rounded-2xl space-y-4 border-white/10 bg-[#0d0d0f]/50">
              {/* Textarea body */}
              <textarea
                value={description}
                name='description'
                onChange={handleChange}
                placeholder="Tell your story... Pair concepts, describe matrices, code your ideas into existence."
                className="w-full bg-transparent border-none min-h-[400px] text-[#dee2ec]/85 text-base sm:text-lg font-sans placeholder:text-[#dee2ec]/20 focus:ring-0 focus:outline-none resize-none leading-relaxed"
              />
            </div>
          </div>
        </div>

        {/* Sidebar Settings Panel */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="glass-panel p-6 md:p-8 rounded-2xl sticky top-28 space-y-8 border-white/10 bg-[#0d0d0f]/50">
            <h3 className="font-serif text-2xl text-white font-bold border-b border-white/10 pb-4">
              Additional Details
            </h3>

            {/* Tags Add/Remove chips widget */}
            <div className="space-y-3">
              <label className="font-mono text-[10px] uppercase tracking-widest text-[#dee2ec]/50 block">Tags</label>

              {/* Tag Input */}
              <input
                type="text"
                value={author}
                onChange={handleChange}
                name='author'
                placeholder="Add author name."
                className="w-full bg-[#070709]/60 border border-white/10 rounded-xl py-3 px-4 focus:ring-2 focus:ring-purple-accent focus:border-transparent outline-none text-sm text-[#dee2ec] placeholder:text-[#dee2ec]/20 transition-all duration-300 glow-input"
              />
            </div>

            {/* Publish Actions CTA Section */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-accent to-purple-accent text-black font-serif font-bold text-base py-4 rounded-xl hover:brightness-110 active:scale-[0.98] transition-all duration-300 shadow-[0_0_30px_rgba(255,107,0,0.2)] cursor-pointer focus:outline-none flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">publish</span>
                {edit.isEdit ? "SGS Update Blog" : "SGS Publish Node"}
              </button>
            </div>
          </div>

          {/* Abstract SVG Cover Art Preview */}
          <div className="glass-panel p-2 rounded-2xl overflow-hidden group border-white/5">
            <div className="h-40 w-full relative bg-[#070709] rounded-xl overflow-hidden flex items-center justify-center border border-white/5">
              <div className="absolute inset-0 mesh-gradient-1 opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <svg className="w-full h-full stroke-cyan-accent/20 group-hover:stroke-cyan-accent/35 group-hover:scale-105 transition-all duration-500" viewBox="0 0 100 100" fill="none">
                <path d="M0 50 Q25 20, 50 50 T100 50" strokeWidth="0.5" />
                <path d="M0 50 Q25 80, 50 50 T100 50" strokeWidth="0.5" />
              </svg>
              <span className="absolute bottom-3 left-3 font-mono text-[9px] uppercase tracking-widest bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-cyan-accent">
                Shader Cover Preview
              </span>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}

export default Write;
