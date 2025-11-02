import React from "react";

export default function AccountSelector({ accounts, selectedAccountId, loading, onChange }) {
  return (
    <select className="select" value={selectedAccountId ?? ""} onChange={onChange}>
      {loading ? (
        <option>Loading accounts...</option>
      ) : accounts.length === 0 ? (
        <option>No accounts</option>
      ) : (
        accounts.map((a) => (
          <option key={a.id} value={a.id}>
            {a.name}
          </option>
        ))
      )}
    </select>
  );
}
