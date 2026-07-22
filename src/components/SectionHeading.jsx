export default function SectionHeading({ eyebrow, title, subtitle, center = false }) {
  return (
    <div className={center ? 'text-center' : ''}>
      {eyebrow && (
        <span className="mb-2 inline-block text-sm font-bold uppercase tracking-wide text-accent-600">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-extrabold text-primary-900 sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className={`mt-3 text-primary-900/70 ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
