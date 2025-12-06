
import { LucideIcon } from 'lucide-react'

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  accentColor: string
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  accentColor,
}: FeatureCardProps) {
  return (
    <div className="bg-[#1E2433] border-2 border-indigo-500/20 rounded-3xl p-10 hover:border-indigo-500/50 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-all duration-300 hover:-translate-y-1">
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
        style={{
          backgroundColor: `${accentColor}1A`,
        }}
      >
        <Icon
          size={32}
          style={{
            color: accentColor,
          }}
        />
      </div>

      <h3 className="text-white font-bold text-2xl mb-3">{title}</h3>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </div>
  )
}