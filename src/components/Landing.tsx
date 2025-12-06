import Image from "next/image"
import HeroImage from "../../public/images/Hero.png"

const Landing = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#0A0E1A] overflow-hidden pt-20">

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[80px]" />
      <div className="absolute bottom-1/5 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[80px]" />
      <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-pink-500/10 rounded-full blur-[80px]" />

      <div className="grid max-w-7xl mx-auto px-8 lg:px-16 py-20 lg:grid-cols-2 gap-16 items-center">
        <div className="text-center lg:text-left">
          <h1 className="font-extrabold text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight mb-6">
            <span className="bg-linear-to-b from-white to-indigo-300 bg-clip-text text-transparent">
              Your AI-Powered Fitness Journey Starts Here
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl lg:text-2xl font-medium leading-relaxed mb-12 max-w-2xl mx-auto lg:mx-0">
            Transform your workouts with intelligent tracking and AI coaching
          </p>

          <button className="bg-linear-to-r from-indigo-500 to-purple-500 text-white font-bold text-xl px-12 py-5 rounded-2xl shadow-[0_0_40px_rgba(99,102,241,0.4)] hover:shadow-[0_0_60px_rgba(99,102,241,0.5)] hover:scale-105 transition-all duration-300">
            Download on App Store
          </button>
        </div>


        <div className="flex justify-center lg:justify-end">
          <div className="relative w-[300px] h-[600px] bg-linear-to-br from-gray-800 to-gray-900 rounded-[3rem] p-3 shadow-[0_32px_64px_rgba(0,0,0,0.6)]">
            <div className="w-full h-full bg-[#0A0E1A] rounded-[2.5rem] overflow-hidden">
              <Image
                src={HeroImage}
                width={1000}
                height={1000}
                alt="Workout Screen"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

      </div>

    </section>
  )
}

export default Landing