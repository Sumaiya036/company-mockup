import React, { useEffect, useState } from "react";
import "./App.css";
import { FALLBACK } from "./Data/fallbackData";
import { safeFetchJSON } from "./utils/safeFetchJSON";
import CompanySelector from "./components/CompanySelector";
import AccountSelector from "./components/AccountSelector";
import OverviewPanel from "./components/OverviewPanel";
import AccountsPanel from "./components/AccountsPanel";

export default function App() {
  const [companies, setCompanies] = useState([]);
  const [companyId, setCompanyId] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const [selectedAccountId, setSelectedAccountId] = useState(null);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [loading, setLoading] = useState({ companies: true, accounts: false });

  // Load companies
  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading((l) => ({ ...l, companies: true }));
      const data = await safeFetchJSON("/data/companies.json");
      if (mounted) {
        if (data && Array.isArray(data)) {
          setCompanies(data);
          setCompanyId(data[0]?.id ?? null);
        } else {
          setCompanies(FALLBACK.companies);
          setCompanyId(FALLBACK.companies[0].id);
        }
        setLoading((l) => ({ ...l, companies: false }));
      }
    })();
    return () => (mounted = false);
  }, []);

  // Load accounts when company changes
  useEffect(() => {
    if (!companyId) return;
    let mounted = true;
    (async () => {
      setLoading((l) => ({ ...l, accounts: true }));
      const data = await safeFetchJSON(`/data/accounts_${companyId}.json`);
      if (mounted) {
        if (data && Array.isArray(data)) {
          setAccounts(data);
          setSelectedAccountId(data[0]?.id ?? null);
          setSelectedAccount(data[0] ?? null);
        } else {
          const fallback = FALLBACK.accounts[companyId] ?? [];
          setAccounts(fallback);
          setSelectedAccountId(fallback[0]?.id ?? null);
          setSelectedAccount(fallback[0] ?? null);
        }
        setLoading((l) => ({ ...l, accounts: false }));
      }
    })();
    return () => (mounted = false);
  }, [companyId]);

  // Update selectedAccount when selectedAccountId changes
  useEffect(() => {
    const acc = accounts.find((a) => a.id === selectedAccountId) ?? null;
    setSelectedAccount(acc);
  }, [selectedAccountId, accounts]);

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <div className="brand">
            <div className="logo">SF</div>
            <div>
              <div className="title">Company Accounts Mockup</div>
            </div>
          </div>
          <div className="controls">
            <CompanySelector
              companies={companies}
              companyId={companyId}
              loading={loading.companies}
              onChange={(e) => setCompanyId(e.target.value)}
            />
            <AccountSelector
              accounts={accounts}
              selectedAccountId={selectedAccountId}
              loading={loading.accounts}
              onChange={(e) => setSelectedAccountId(e.target.value)}
            />
          </div>
        </div>

        <div className="card-grid">
          <div className="panel">
            <h3>Overview</h3>
            <OverviewPanel selectedAccount={selectedAccount} />
          </div>
          <div className="panel">
            <h3>Accounts</h3>
            <AccountsPanel
              accounts={accounts}
              selectedAccountId={selectedAccountId}
              loading={loading.accounts}
              onSelect={setSelectedAccountId}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
