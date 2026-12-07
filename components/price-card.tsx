export function PriceCard({
  name,
  price,
  timeline,
  audience,
  items,
}: {
  name: string;
  price: string;
  timeline: string;
  audience: string;
  items: string[];
}) {
  return (
    <div className="price">
      <div>
        <h3 className="spec-name" style={{ margin: 0 }}>
          {name}
        </h3>
        <p className="price-amount" style={{ marginTop: 10 }}>
          {price}
        </p>
        <p className="meta" style={{ marginTop: 6 }}>
          {timeline}
        </p>
      </div>

      <p style={{ color: "var(--color-ink-2)", margin: 0, fontSize: "0.9375rem" }}>
        {audience}
      </p>

      <ul className="price-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
