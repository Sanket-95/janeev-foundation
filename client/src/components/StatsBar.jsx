import { stats } from '../data/siteContent'
import AnimatedCounter from './AnimatedCounter'

export default function StatsBar() {
  return (
    <div className="relative z-10 -mt-10 sm:-mt-12">
      <div className="section-container">
        <div className="grid grid-cols-2 gap-4 rounded-2xl bg-gradient-to-b from-white to-primary-50/40 p-6 shadow-2xl sm:grid-cols-4 lg:grid-cols-7 lg:gap-2">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-extrabold text-gold-600 sm:text-3xl">
                <AnimatedCounter value={stat.value} />
              </p>
              <p className="mt-1 text-xs font-medium text-primary-900/75 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
