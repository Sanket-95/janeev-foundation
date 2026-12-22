import { Link } from 'react-router-dom'

export default function WorkAreaCard({ area }) {
  return (
    <Link
      to={`/our-work/${area.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-primary-100 bg-white shadow-md transition-shadow hover:shadow-xl"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={area.image}
          alt={area.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className={`absolute inset-x-0 top-0 ${area.color} px-4 py-2 text-white`}>
          <span className="text-sm font-bold">{area.title}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="flex-1 text-sm text-primary-900/80">{area.shortDesc}</p>
        <span className="mt-3 text-sm font-semibold text-accent-600 group-hover:underline">
          अधिक वाचा →
        </span>
      </div>
    </Link>
  )
}
