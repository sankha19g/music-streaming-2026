import { Routes, Route } from 'react-router-dom'
import TopNav from './components/topnav'
import Player from './components/player'
import Home from './components/Home'
import Trending from './components/Trending'
import Categories from './components/Categories'





function App() {
  return (
    <div className="min-h-screen bg-[#0d0d12] text-white">
      <TopNav />
      <main className="max-w-7xl mx-auto pb-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Trending" element={<Trending />} />
          <Route path="/Categories" element={<Categories />} />
          {/* Add more routes as needed */}
        </Routes>
      </main>
      <Player />
    </div>
  )
}

export default App