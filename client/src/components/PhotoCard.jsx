export default function PhotoCard({ image, label, category }) {
  return (
    <figure className="group relative overflow-hidden rounded-xl bg-primary-950 shadow-md">
      <img
        src={image}
        alt={label}
        className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3">
        {category && (
          <span className="mb-1 inline-block rounded-full bg-accent-500 px-2 py-0.5 text-[10px] font-bold text-white">
            {category}
          </span>
        )}
        <p className="text-sm font-semibold text-white">{label}</p>
      </figcaption>
    </figure>
  )
}
