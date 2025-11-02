import React from "react";

export default function AccountsPanel({ accounts, selectedAccountId, loading, onSelect }) {
  return (
    <div className="account-list">
      {loading ? (
        <div className="placeholder">Loading accounts...</div>
      ) : accounts.length === 0 ? (
        <div className="placeholder">No accounts for this company</div>
      ) : (
        accounts.map((a) => (
          <div
            key={a.id}
            className={`account-item ${a.id === selectedAccountId ? "selected" : ""}`}
            onClick={() => onSelect(a.id)}
          >
            <div>
              <div style={{ fontWeight: 700 }}>{a.name}</div>
              <div className="small">ID: {a.id}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: 800 }}>${Number(a.balance).toLocaleString()}</div>
              <div className="small">{a.metrics?.users ?? 0} users</div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
