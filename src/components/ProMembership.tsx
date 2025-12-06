import { Check, Crown } from "lucide-react"

const ProMembership = () => {
  const features = [
    'Unlimited AI requests',
    'AI Workout Generator',
    'Unlimited Workouts',
    'Priority Support'
  ]


  return (
    <section className='bg-linear-to-b from-[#0A0E1A] to-[#141925] py-32 px-8 lg:px-16'>
      <div className='max-w-7xl mx-auto'>
        <div className="text-center mb-16">
          <h2 className="text-white font-bold text-4xl md:text-5xl mb-6">
            Unlock Your Full Potential
          </h2>
          <p className="text-gray-400 text-xl">
            Upgrade To Pro for unlimited access
          </p>
        </div>

        <div className="max-w-[480px] mx-auto bg-[#1E2433] border-2 border-indigo-500 rounded-3xl p-16 shadow-[0_0_60px_rgba(99,102,241,0.3)]">
          <div className="flex flex-col items-center justify-center mb-4">
            <Crown size={64} className="text-yellow-500 mx-auto mb-6" />
            <h3 className="text-white font-bold text-2xl md:text-3xl mb-4">Pro Membership</h3>
            <div className="text-indigo-500 font-extrabold text-6xl mb-2">
              $4.99
            </div>
            <p className="text-gray-400 text-sm">per month</p>
            <p className="text-gray-400 text-sm mt-2">
              Cancel anytime. No commitments.
            </p>
          </div>

          <div className="max-w-[480px]">
            {
              features.map((feature) => (
                <div className="flex flex-row gap-4 mb-2 p-2">
                  <Check color="green" className="rounded-full" />
                  <p className="text-white font-semibold text-lg">{feature}</p>
                </div>
              ))
            }
          </div>

          <button className="w-full bg-linear-to-r from-yellow-500 to-orange-500 text-black font-bold rounded-2xl px-12 py-5 hover:shadow-[0_0_40px_rgba(234,179,8,0.4)] hover:scale-105 transition-all duration-300">
            <p>Get Started</p>
          </button>
        </div>
      </div>
    </section>
  )
}

export default ProMembership