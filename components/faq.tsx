export function Faq({ children }: { children: React.ReactNode }) {
  return <div className="faq">{children}</div>;
}

export function FaqItem({
  question,
  children,
}: {
  question: string;
  children: React.ReactNode;
}) {
  return (
    <details>
      <summary>{question}</summary>
      <div className="faq-body">{children}</div>
    </details>
  );
}
