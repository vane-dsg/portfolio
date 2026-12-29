// números do resultado, lado a lado no computador e um por linha no celular. items: [[número, o que ele mede, comparação]]; note: observação sobre os dados, embaixo
export const KeyNumbers = ({ items, note }) => (
  <div className="kn">
    <ul role="list">
      {items.map(([n, what, compare]) => (
        <li key={what}>
          <strong>{n}</strong> <span>{what}</span> <small>{compare}</small>
        </li>
      ))}
    </ul>
    {note && <p className="st-cap">{note}</p>}
  </div>
);
