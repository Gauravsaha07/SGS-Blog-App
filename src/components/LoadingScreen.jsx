import React from 'react'

const LoadingScreen = ({ loadingMessage = "Loading..." }) => {
    return (
        <>
            <div className="min-h-screen flex items-center justify-center pt-28 pb-12 px-6 relative overflow-hidden">
                {/* Background Aurora Decorative Glows */}
                <div className="absolute top-1/4 -left-20 w-80 h-80 bg-purple-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-cyan-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
                <h1 className="text-centre text-4xl">{loadingMessage}</h1>
            </div>
        </>
    )
}

export default LoadingScreen
