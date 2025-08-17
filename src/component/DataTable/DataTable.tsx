import React from "react";

interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  selectable?: boolean;
  onRowSelect?: (rows: T[]) => void;
}

function DataTable<T extends { id: number }>({
  data,
  columns,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [selectedRows, setSelectedRows] = React.useState<number[]>([]);

  const handleSelect = (id: number) => {
    let updated: number[];
    if (selectedRows.includes(id)) {
      updated = selectedRows.filter((rowId) => rowId !== id);
    } else {
      updated = [...selectedRows, id];
    }
    setSelectedRows(updated);
    if (onRowSelect) {
      onRowSelect(data.filter((row) => updated.includes(row.id)));
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse rounded-xl overflow-hidden shadow">
        <thead>
          <tr className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
            {selectable && <th className="p-3 text-left">Select</th>}
            {columns.map((col) => (
              <th key={col.key} className="p-3 text-left font-semibold">
                {col.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length + (selectable ? 1 : 0)}
                className="text-center p-4 text-gray-500 italic"
              >
                No data available
              </td>
            </tr>
          ) : (
            data.map((row, index) => (
              <tr
                key={row.id}
                className={`${
                  index % 2 === 0 ? "bg-gray-50" : "bg-white"
                } hover:bg-indigo-50 transition`}
              >
                {selectable && (
                  <td className="p-3 text-center">
                    <label htmlFor={`select-row-${row.id}`} className="sr-only">
                      Select row {row.id}
                    </label>
                    <input
                      id={`select-row-${row.id}`}
                      type="checkbox"
                      checked={selectedRows.includes(row.id)}
                      onChange={() => handleSelect(row.id)}
                      className="w-4 h-4 accent-indigo-500"
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={col.key} className="p-3 text-gray-700">
                    {String(row[col.dataIndex])}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
