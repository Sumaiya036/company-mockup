import React from "react";

export default function CompanySelector({ companies, companyId, loading, onChange }) {
  return (
    <select className="select" value={companyId ?? ""} onChange={onChange}>
      {loading ? (
        <option>Loading companies...</option>
      ) : (
        companies.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))
      )}
    </select>
  );
}
