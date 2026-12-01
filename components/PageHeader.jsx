// Consistent title block at the top of every inner page.
const PageHeader = ({ eyebrow, title, subtitle, className = "" }) => (
  <header className={`max-w-[720px] mb-10 xl:mb-14 ${className}`}>
    {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
    <h1 className="h2 mb-4">{title}</h1>
    {subtitle && <p className="text-white/60 text-base xl:text-lg">{subtitle}</p>}
  </header>
);

export default PageHeader;
