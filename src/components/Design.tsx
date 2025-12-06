import HeroImage from "../../public/images/Hero.png"
import AI from "../../public/images/AI.png"
import Exercises from "../../public/images/Exercises.png"
import Templates from "../../public/images/Templates.png"
import Image, { StaticImageData } from "next/image"

interface ScreenShots {
  label: string
  src: StaticImageData
}


const Design = () => {
  const screenshots: ScreenShots[] = [
    {
      label: 'Track Workouts',
      src:  HeroImage ,
    },
    {
      label: 'AI Coach',
      src: AI ,
    },
    {
      label: 'Exercise Library',
      src: Exercises ,
    },
    {
      label: 'Templates',
      src: Templates ,
    }
  ]
  return (
    <section className="bg-linear-to-b from-[#0A0E1A] to-[#141925] py-32 px-8 lg:px-16 overflow-hidden">
      <div className="max-w-7xl  mx-auto">
        <h2 className="text-white font-bold text-4xl md:text-5xl text-center mb-16">
          Beautiful Design. Powerful Results.
        </h2>

        <div className="flex gap-10 overflow-x-scroll pb-8 scrollbar-hide snap-x snap-mandatory pl-2">
          {screenshots.map((screenshot, index) => (
            <div key={index} className="shrink-0 text-center snap-center">
              <div
                className={`w-[280px] h-[560px] bg-linear-to-br from-gray-800 to-gray-900 rounded-[3rem] p-3 shadow-[0_16px_48px_rgba(0,0,0,0.5)] ${index === 1 ? 'shadow-[0_16px_48px_rgba(99,102,241,0.3)]' : ''}`}
              >
                <div className="w-full h-full bg-[#0A0E1A] rounded-[2.5rem] overflow-hidden p-1">

                  <Image src={screenshot.src} width={1000} height={1000} alt="Screenshot of Fitrackr" />

                </div>
              </div>
              <p className="text-gray-400 font-medium text-sm mt-4">
                {screenshot.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


export default Design