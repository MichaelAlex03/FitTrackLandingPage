

const Header = () => {
  return (
    <header className='fixed bg-[#0A0E1A]/95 backdrop-blur-md border-b border-[#1E2433] z-10 w-full'>

      <div className="max-w-7xl mx-auto px-8 lg:px-16 h-20 flex items-center justify-between">
        <div className='flex flex-row gap-3 items-center'>
          <div className='bg-linear-to-br from-indigo-500 to-purple-500 w-10 h-10 rounded-xl flex items-center justify-center'>
            <span className="text-white font-bold text-xl">F</span>
          </div>
          <h1 className='text-white font-bold text-2xl'>
            FitTrackr
          </h1>
        </div>

        <button className="bg-linear-to-r from-indigo-500 to-purple-500 text-white font-bold px-8 py-3 rounded-xl hover:shadow-[0_0_40px_rgba(99,102,241,0.4)] transition-all duration-300 hover:scale-105">
          Download App
        </button>
      </div>
    </header>
  )
}

export default Header