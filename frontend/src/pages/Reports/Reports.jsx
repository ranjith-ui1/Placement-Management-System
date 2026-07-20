import { Link } from "react-router-dom";

function Reports() {
  const reportData = [
    {
      id: 1,
      company: "TCS",
      selected: 45,
      package: "3.6 LPA",
    },
    {
      id: 2,
      company: "Infosys",
      selected: 32,
      package: "4.2 LPA",
    },
    {
      id: 3,
      company: "Accenture",
      selected: 28,
      package: "4.5 LPA",
    },
  ];

  return (
    <div className="reports-container">
      <h2>Placement Reports</h2>

      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Company</th>
            <th>Students Selected</th>
            <th>Package</th>
          </tr>
        </thead>

        <tbody>
          {reportData.map((report) => (
            <tr key={report.id}>
              <td>{report.id}</td>
              <td>{report.company}</td>
              <td>{report.selected}</td>
              <td>{report.package}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Reports;