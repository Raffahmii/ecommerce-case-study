export default function ResultTable({ columns = [], rows = [] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full text-xs">
        <thead className="bg-brand-50">
          <tr>
            {columns.map((c) => (
              <th key={c} className="text-left px-3 py-2 text-[10px] uppercase tracking-wider text-muted font-semibold whitespace-nowrap">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-line/60 hover:bg-brand-50/50">
              {r.map((v, j) => (
                <td key={j} className="px-3 py-2 text-ink tabular-nums whitespace-nowrap">
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}