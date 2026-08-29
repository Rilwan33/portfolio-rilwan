export function SectionHeading({ title, subtitle }: { title: string, subtitle?: string }) {
  return (
    <div className="mb-12 text-center md:text-left">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
        {title}<span className="text-primary">.</span>
      </h2>
      {subtitle && <p className="text-text-muted text-lg max-w-2xl">{subtitle}</p>}
    </div>
  );
}
