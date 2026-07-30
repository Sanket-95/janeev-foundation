export default function PageHeader({ title, subtitle }) {
  return (
    <div className="bg-gradient-to-br from-primary-800 via-primary-700 to-primary-900 py-16 text-center text-white">
      <div className="section-container">
        <h1 className="text-3xl font-extrabold sm:text-4xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-3 max-w-2xl text-primary-100/90">{subtitle}</p>}
      </div>
    </div>
  )
}
