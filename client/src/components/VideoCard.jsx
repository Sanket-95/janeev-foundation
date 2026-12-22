export default function VideoCard({ youtubeId, label, category }) {
  return (
    <article className="overflow-hidden rounded-xl border border-primary-100 bg-white shadow-md">
      <div className="h-1 bg-gradient-to-r from-primary-500 to-accent-500" />
      <div className="aspect-video w-full bg-primary-950">
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}`}
          title={label}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
      <div className="p-4">
        {category && (
          <span className="mb-1 inline-block rounded-full bg-accent-500 px-2 py-0.5 text-[10px] font-bold text-white">
            {category}
          </span>
        )}
        <p className="text-sm font-semibold text-primary-900">{label}</p>
      </div>
    </article>
  )
}
