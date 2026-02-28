function Check({ ok }) {
  return <span className="check">{ok ? "✓" : ""}</span>;
}

export default function CompareTable({ columns, rows }) {
  return (
    <div className="tableWrap">
      <table className="table">
        <thead>
          <tr>
            <th></th>
            {columns.map((c) => (
              <th key={c.key}>{c.label}</th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th className="rowLabel">{r.label}</th>

              {columns.map((c) => (
                <td key={c.key}>
                  <Check ok={!!r[c.key]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}