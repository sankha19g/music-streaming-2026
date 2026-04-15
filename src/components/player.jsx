import { useState } from 'react'

const Player = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(80)

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0d0d12]/80 backdrop-blur-xl border-t border-white/10 px-6 py-3 flex items-center justify-between z-50">
      {/* Current Track */}
      <div className="flex items-center gap-4 w-1/3">
        <div className="w-14 h-14 bg-white/10 rounded-lg flex items-center justify-center text-2xl overflow-hidden shadow-lg">
          💿
        </div>
        <div className="flex flex-col">
          <span className="font-semibold text-sm hover:underline cursor-pointer">Midnight Jazz Echoes</span>
          <span className="text-xs text-gray-400 hover:text-white transition-colors cursor-pointer">Blue Notes</span>
        </div>
        <button className="text-xl text-gray-500 hover:text-white transition-colors ml-2">♡</button>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-2 max-w-lg w-full">
        <div className="flex items-center gap-6">
          <button className="text-xl text-gray-500 hover:text-white transition-colors">shuffle</button>
          <button className="text-2xl text-gray-300 hover:text-white transition-colors">prev</button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center text-xl hover:scale-105 transition-transform active:scale-95 shadow-lg"
          >
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button className="text-2xl text-gray-300 hover:text-white transition-colors">next</button>
          <button className="text-xl text-gray-500 hover:text-white transition-colors">repeat</button>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full flex items-center gap-3">
          <span className="text-[10px] text-gray-500 font-mono">1:24</span>
          <div className="flex-1 h-1 bg-white/10 rounded-full relative group cursor-pointer">
            <div className="absolute top-0 left-0 h-full w-1/3 bg-white rounded-full group-hover:bg-indigo-400 transition-colors"></div>
            <div className="hidden group-hover:block absolute top-1/2 left-1/3 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
          </div>
          <span className="text-[10px] text-gray-500 font-mono">3:45</span>
        </div>
      </div>

      {/* Volume & Extra */}
      <div className="flex items-center justify-end gap-4 w-1/3">
        <button className="text-gray-400 hover:text-white transition-colors">lyric</button>
        <button className="text-gray-400 hover:text-white transition-colors">queue</button>
        <div className="flex items-center gap-2 w-32">
          <span className="text-xl text-gray-500">🔊</span>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            className="w-full h-1 bg-white/10 rounded-full accent-white cursor-pointer"
          />
        </div>
      </div>
    </div>
  )
}

export default Player
