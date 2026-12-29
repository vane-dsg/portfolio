export const TopicList = ({ data: [title, items] }) => (
  <div className="st-row">
    <h3>{title}</h3>
    <dl className="sg-open">
      {items.map(([h, x]) => (
        <div key={h}>
          <dt>{h}</dt>
          <dd>{x}</dd>
        </div>
      ))}
    </dl>
  </div>
);
