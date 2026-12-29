import { caseText } from "../base/richText.jsx";

// comparação em texto, em duas ou três colunas. heads: títulos das colunas; rows: uma lista por linha
export const ComparisonTable = ({ heads, rows }) => (
  <table className={heads.length > 2 ? "sg-ba sg-ba--3" : "sg-ba"} role="table">
    <thead role="rowgroup">
      <tr role="row">
        {heads.map(h => (
          <th key={h} role="columnheader" scope="col">
            {h}
          </th>
        ))}
      </tr>
    </thead>
    <tbody role="rowgroup">
      {rows.map(r => (
        <tr key={r[0]} role="row">
          {r.map((x, i) => (
            <td key={x} role="cell" data-h={heads[i]}>
              {caseText(x)}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);
