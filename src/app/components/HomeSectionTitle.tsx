type Props = {
  title: string;
  accentFirst?: boolean;
  id?: string;
  className?: string;
};

export function HomeSectionTitle({ title, accentFirst = false, id, className = "" }: Props) {
  const split = accentFirst ? title.indexOf(" ") : title.lastIndexOf(" ");
  const start = accentFirst ? 0 : split + 1;
  const end = accentFirst && split >= 0 ? split : title.length;

  return (
    <h2 id={id} data-home-entry className={`home-section-title ${className}`.trim()}>
      <span className="home-line">
        {title.slice(0, start)}
        <span className="text-accent">{title.slice(start, end)}</span>
        {title.slice(end)}
      </span>
    </h2>
  );
}
