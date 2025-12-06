import {
  Sparkles,
  Dumbbell,
  Edit,
  BookOpen,
  Copy,
  TrendingUp,
} from 'lucide-react'
import { FeatureCard } from './FeatureCard'

const Features = () => {
  const features = [
    {
      icon: Sparkles,
      title: 'AI Fitness Coach',
      description:
        'Get instant answers to fitness questions with ChatGPT-5 powered coaching',
      accentColor: '#6366F1',
    },
    {
      icon: Dumbbell,
      title: 'Smart Workout Tracking',
      description:
        'Track sets, reps, and weights with an intuitive interface built for the gym',
      accentColor: '#A855F7',
    },
    {
      icon: Edit,
      title: 'Custom Workouts',
      description:
        'Create unlimited custom workouts tailored to your goals and preferences',
      accentColor: '#EC4899',
    },
    {
      icon: BookOpen,
      title: 'Exercise Library',
      description:
        'Access hundreds of exercises with detailed instructions and form tips',
      accentColor: '#F97316',
    },
    {
      icon: Copy,
      title: 'Workout Templates',
      description:
        'Quick-start your training with professionally designed workout templates',
      accentColor: '#10B981',
    },
    {
      icon: TrendingUp,
      title: 'Progress Analytics',
      description: 'Visualize your strength gains and track progress over time',
      accentColor: '#3B82F6',
    },
  ]
  return (
    <section className="bg-[#0A0E1A] py-32 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-white font-bold text-4xl md:text-5xl mb-6">
            Everything You Need to Succeed
          </h2>
          <p className="text-gray-400 text-xl">
            Powerful features designed for your fitness journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features