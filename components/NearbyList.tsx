type Item = {
  place: string;
  time: string;
};

export function NearbyList({ items }: { items: Item[] }) {
  return (
    <div className="nearby-card">
      <div>
        <p className="eyebrow">Bisceglie a piedi</p>
        <h3>Da qui, la città si vive senza filtri.</h3>
        <p>
          La posizione è il vantaggio competitivo più forte della struttura. Questa sezione la rende concreta e subito
          comprensibile.
        </p>
      </div>
      <ul className="nearby-list">
        {items.map((item) => (
          <li key={item.place}>
            <span>{item.place}</span>
            <strong>{item.time}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
