export function SectionHeader({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <div className="sec-head">
      <span className="sec-num" aria-hidden="true">
        {index}
      </span>
      <h2 className="h2">{title}</h2>
    </div>
  );
}
