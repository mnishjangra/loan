function SectionTitle({ subtitle, title, description, centered = true }) {
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="text-sm font-semibold uppercase tracking-wider text-emerald-600">{subtitle}</p>
      <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">{title}</h2>
      {description && <p className="mt-3 text-slate-600">{description}</p>}
    </div>
  )
}

export default SectionTitle
