import "./Companies.css";
import { Link } from "react-router-dom";

function Companies() {
  const companies = [
    { id: 1, name: "TCS", package: "3.5 LPA" },
    { id: 2, name: "Infosys", package: "4.5 LPA" },
    { id: 3, name: "Wipro", package: "5 LPA" },
    { id: 4, name: "Accenture", package: "6 LPA" },
  ];

  return (
    <div className="companies">
      <h1>Recruiting Companies</h1>

      <div className="company-container">
        {companies.map((company) => (
          <div className="company-card" key={company.id}>
            <h2>{company.name}</h2>
            <p><strong>Package:</strong> {company.package}</p>

            <Link
              className="details-btn"
              to={`/company/${company.id}`}
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Companies;