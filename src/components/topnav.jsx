import { Link } from 'react-router-dom'

const TopNav = () => {
    return (
        <nav className="flex items-center justify-between px-8 py-4 bg-white/5 backdrop-blur-md border-b border-white/10 sticky top-0 z-50">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
                <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center text-xl transition-transform group-hover:scale-110">
                    🎵
                </div>
                <span className="text-xl font-bold tracking-tight text-white">FlowStream</span>
            </Link>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-8">
                <div className="relative group">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors">
                        🔍
                    </span>
                    <input
                        type="text"
                        placeholder="Search for music, artists..."
                        className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:bg-white/10 transition-all"
                    />
                </div>
            </div>

            {/* Navigation Links */}
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-4 text-sm font-medium text-gray-400">
                    <Link to="/" className="hover:text-white transition-colors">Home</Link>
                    <Link to="/Trending" className="hover:text-white transition-colors">Trending</Link>
                    <Link to="/Categories" className="hover:text-white transition-colors">Categories</Link>
                </div>

                <div className="h-4 w-px bg-white/10 mx-2"></div>

                <div className="flex items-center gap-3">
                    <button className="text-sm font-medium text-white hover:text-indigo-400 transition-colors">
                        Login
                    </button>
                    <button className="bg-white text-black text-sm font-bold px-5 py-2 rounded-full hover:bg-indigo-50 transition-transform active:scale-95">
                        Sign Up
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default TopNav