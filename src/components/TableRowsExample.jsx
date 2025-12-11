import React from "react";

function TableRowsExample() {
  const rows = [
    { id: 1, name: "Item 1", price: "₹10" },
    { id: 2, name: "Item 2", price: "₹20" },
  ];

  return (
    <table border={1}>
      <tbody>
        {rows.map((row) => (
          <React.Fragment key={row.id}>
            <tr>
              <td>{row.name}</td>
              <td>{row.price}</td>
            </tr>
          </React.Fragment>
        ))}
      </tbody>
    </table>
  );
}
export default TableRowsExample;