import { Check } from 'lucide-react'
import Image from 'next/image'
import AIimage from "../../public/images/AI.png"

const AI = () => {
  const features = [
    'Instant answers to any fitness question',
    'Form tips and exercise guidance',
    'Nutrition and meal planning advice',
    'Motivation and accountability support',
    'AI-generated workout plans',
  ]
  return (
    <section className="bg-[#0A0E1A] py-32 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        <div className="flex justify-center">
          <div className="w-[320px] h-[640px] bg-linear-to-br from-gray-800 to-gray-900 rounded-[3rem] p-3 shadow-[0_32px_64px_rgba(0,0,0,0.6)]">
            <div className="w-full h-full bg-[#0A0E1A] rounded-[2.5rem] overflow-hidden p-1">
              <Image src={AIimage} width={1000} height={1000} alt='AI Coach Screen in FitTrackr'/>
            </div>
          </div>
        </div>

        <div>
          <div className="inline-block bg-indigo-500/15 border border-indigo-500/30 rounded-full px-4 py-2 mb-6">
            <span className="text-indigo-400 font-semibold text-sm">
              Powered by ChatGPT-5
            </span>
          </div>

          <h2 className="font-bold text-4xl md:text-5xl mb-6">
            <span className="bg-linear-to-b from-white to-indigo-300 bg-clip-text text-transparent">
              AI-Powered Coaching
            </span>
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mb-10">
            Your personal fitness assistant, available 24/7 to answer questions,
            provide guidance, and keep you motivated on your journey.
          </p>

          <div className="space-y-5">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="shrink-0 w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center mt-0.5">
                  <Check size={16} className="text-emerald-500" />
                </div>
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default AI