export default function SectionHeading({ title, subtitle, center = true, divider = true, className = '' }) {
  return (
    <div className={`${center ? 'text-center' : ''} ${className}`}>
      <h2 className={`section-heading ${center ? '' : 'text-left'}`}>{title}</h2>
      {divider && <div className={`h-1 w-20 rounded-full bg-brand-blue mt-3 ${center ? 'mx-auto' : ''}`} />}
      {subtitle && <p className={`section-subheading mt-3 max-w-2xl ${center ? 'mx-auto' : ''}`}>{subtitle}</p>}
    </div>
  );
}
