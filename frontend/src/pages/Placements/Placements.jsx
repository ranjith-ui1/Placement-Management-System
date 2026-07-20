import React from "react";

const placements = [
  {
    id: 1,
    company: "TCS",
    role: "Software Developer",
    package: "3.6 LPA",
    status: "Selected",
  },
  {
    id: 2,
    company: "Infosys",
    role: "System Engineer",
    package: "4.2 LPA",
    status: "Applied",
  },
  {
    id: 3,
    company: "Accenture",
    role: "Associate Software Engineer",
    package: "4.5 LPA",
    status: "Interview",
  },
];

function Placements() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Placement Details</h1>

      <table
        border="1"
        cellPadding="10"
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Company</th>
            <th>Role</th>
            <th>Package</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {placements.map((placement) => (
            <tr key={placement.id}>
              <td>{placement.id}</td>
              <td>{placement.company}</td>
              <td>{placement.role}</td>
              <td>{placement.package}</td>
              <td>{placement.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Placements;