const Home = () => (
    <div className="p-8">
        <h1 className="text-4xl font-bold mb-6">Explore Music</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="h-48 rounded-2xl bg-linear-to-br from-indigo-600 to-purple-700 p-6 flex flex-col justify-end">
                <span className="text-xs font-bold uppercase tracking-widest text-white/70 mb-1">New Release</span>
                <h2 className="text-2xl font-bold">Midnight Jazz Echoes</h2>
            </div>
            <div className="h-48 rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-end group hover:bg-white/10 transition-colors cursor-pointer">
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-1">Playlist</span>
                <h2 className="text-2xl font-bold">Lofi Study Beats</h2>
            </div>
        </div>
    </div>
)

export default Home