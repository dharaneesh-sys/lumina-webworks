export function CaseBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section style={{ marginTop: 48 }}>
      <h2 className="label">{label}</h2>
      <div className="prose" style={{ marginTop: 12 }}>
        {children}
      </div>
    </section>
  );
}
