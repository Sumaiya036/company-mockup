import React from "react";

export default function OverviewPanel({ selectedAccount }) {
  if (!selectedAccount)
    return <div className="placeholder">Select a company and account to see data.</div>;

  const { name, balance, metrics, activity } = selectedAccount;

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700 }}>{name}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="small">Balance</div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>
            ${Number(balance).toLocaleString()}
          </div>
        </div>
      </div>

      <div style={{ height: 12 }} />

      <div className="kpi-row">
        <div className="kpi">
          <div className="num">${(metrics?.revenue ?? 0).toLocaleString()}</div>
          <div className="label">Revenue</div>
        </div>
        <div className="kpi">
          <div className="num">{metrics?.users ?? 0}</div>
          <div className="label">Active Users</div>
        </div>
        <div className="kpi">
          <div className="num">{metrics?.growth ?? 0}%</div>
          <div className="label">Growth</div>
        </div>
      </div>

      <div style={{ height: 16 }} />

      <div>
        <h4 style={{ margin: "0 0 8px 0" }}>Recent activity</h4>
        {activity && activity.length ? (
          <div style={{ display: "grid", gap: 8 }}>
            {activity.map((act, i) => (
              <div
                key={i}
                style={{ padding: 10, borderRadius: 8, background: "rgba(255,255,255,0.01)" }}
              >
                <div style={{ fontSize: 13, fontWeight: 700 }}>{act.title}</div>
                <div className="small">
                  {act.date} • {act.detail}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="placeholder">No recent activity</div>
        )}
      </div>
    </>
  );
}
