interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
  as?: "h2" | "h3";
  id?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  center,
  as: Tag = "h2",
  id,
}: SectionHeadingProps) {
  return (
    <div className={center ? "editorial-heading centered" : "editorial-heading"}>
      {eyebrow && <p className="kicker">{eyebrow}</p>}
      <Tag id={id}>{title}</Tag>
      {description && <p className="section-note">{description}</p>}
    </div>
  );
}
