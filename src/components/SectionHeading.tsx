type SectionHeadingProps = {
  headingId: string;
  title: string;
  description?: string;
};

export function SectionHeading({ headingId, title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2 id={headingId}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
