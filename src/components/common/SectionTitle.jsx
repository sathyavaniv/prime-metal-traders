const SectionTitle = ({ eyebrow, title, description, align = 'left' }) => (
  <div className={`mb-12 ${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}`}>
    <p className="text-sm font-bold uppercase tracking-[0.3em] text-orange-500">{eyebrow}</p>
    <h2 className="mt-3 text-3xl font-extrabold text-slate-950 md:text-5xl">{title}</h2>
    {description && <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p>}
  </div>
);

export default SectionTitle;
