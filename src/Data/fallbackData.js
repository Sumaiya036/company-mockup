export const FALLBACK = {
  companies: [
    { id: "company-1", name: "Aurora Tech" },
    { id: "company-2", name: "BlueWave Holdings" },
  ],
  accounts: {
    "company-1": [
      {
        id: "acct-1a",
        name: "Account 1",
        balance: 12345.67,
        metrics: { revenue: 23456, users: 1450, growth: 12.4 },
      },
      {
        id: "acct-1b",
        name: "Account 2",
        balance: 9876.54,
        metrics: { revenue: 11200, users: 980, growth: 3.1 },
      },
    ],
    "company-2": [
      {
        id: "acct-2a",
        name: "Main Account",
        balance: 55555.55,
        metrics: { revenue: 45000, users: 3200, growth: 21.8 },
      },
      {
        id: "acct-2b",
        name: "Secondary",
        balance: 4200.0,
        metrics: { revenue: 3000, users: 210, growth: -2.1 },
      },
    ],
  },
};
