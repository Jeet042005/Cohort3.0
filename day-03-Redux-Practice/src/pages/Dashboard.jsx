import React, { useState } from "react";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      change: "+20.1%",
      trend: "up",
    },
    { title: "Active Users", value: "2,350", change: "+180.1%", trend: "up" },
    { title: "Sales", value: "+12,234", change: "+19%", trend: "up" },
    { title: "Active Now", value: "573", change: "+201", trend: "up" },
  ];

  const recentTransactions = [
    {
      id: 1,
      name: "Liam Johnson",
      email: "liam@example.com",
      amount: "$250.00",
      status: "Completed",
      date: "Oct 12, 2026",
    },
    {
      id: 2,
      name: "Olivia Smith",
      email: "olivia@example.com",
      amount: "$150.00",
      status: "Pending",
      date: "Oct 12, 2026",
    },
    {
      id: 3,
      name: "Noah Williams",
      email: "noah@example.com",
      amount: "$350.00",
      status: "Completed",
      date: "Oct 11, 2026",
    },
    {
      id: 4,
      name: "Emma Brown",
      email: "emma@example.com",
      amount: "$450.00",
      status: "Completed",
      date: "Oct 10, 2026",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-indigo-500 selection:text-white flex">
      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-gray-900 border-r border-gray-800 p-6 space-y-8 min-h-screen">
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold tracking-wider text-indigo-400">
            BrandLogo
          </span>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { label: "Dashboard", active: true, icon: "📊" },
            { label: "Analytics", active: false, icon: "📈" },
            { label: "Products", active: false, icon: "📦" },
            { label: "Customers", active: false, icon: "👥" },
            { label: "Settings", active: false, icon: "⚙️" },
          ].map((item, idx) => (
            <a
              key={idx}
              href={`#${item.label.toLowerCase()}`}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 ${
                item.active
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                  : "text-gray-400 hover:text-white hover:bg-gray-800/60"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* User Card at bottom of sidebar */}
        <div className="pt-6 border-t border-gray-800 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center font-bold text-indigo-400">
            JD
          </div>
          <div>
            <p className="text-sm font-semibold text-white">John Doe</p>
            <p className="text-xs text-gray-400">john@example.com</p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar Header */}
        <header className="bg-gray-900/60 backdrop-blur-md border-b border-gray-800 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center space-x-4">
            {/* Mobile menu trigger */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800"
            >
              ☰
            </button>
            <h1 className="text-xl font-bold text-white">Dashboard Overview</h1>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="Search..."
                className="w-64 px-4 py-2 rounded-xl bg-gray-950 border border-gray-800 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
            <button className="p-2 rounded-xl bg-gray-950 border border-gray-800 text-gray-400 hover:text-white">
              🔔
            </button>
          </div>
        </header>

        {/* Dashboard Main View */}
        <main className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-gray-900/40 border border-gray-800/80 backdrop-blur-xl hover:border-indigo-500/30 transition-all duration-300"
              >
                <p className="text-sm font-medium text-gray-400">
                  {stat.title}
                </p>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-2xl font-extrabold text-white">
                    {stat.value}
                  </span>
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    {stat.change}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts & Activity Overview Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Visual Box / Performance Card */}
            <div className="lg:col-span-2 p-6 rounded-2xl bg-gray-900/40 border border-gray-800/80 backdrop-blur-xl flex flex-col justify-between">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Revenue Overview
                  </h2>
                  <p className="text-xs text-gray-400">
                    Monthly revenue trends and growth
                  </p>
                </div>
                <select className="bg-gray-950 border border-gray-800 text-xs text-gray-300 rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500">
                  <option>Last 30 Days</option>
                  <option>Last 3 Months</option>
                  <option>Last Year</option>
                </select>
              </div>

              {/* Placeholder Graph Visual */}
              <div className="h-64 w-full bg-gradient-to-t from-indigo-500/10 via-purple-500/5 to-transparent rounded-xl border border-dashed border-gray-800 flex items-end p-4 space-x-2">
                {[40, 65, 30, 85, 95, 75, 55, 90, 80, 100, 70, 85].map(
                  (height, i) => (
                    <div
                      key={i}
                      className="flex-1 flex flex-col items-center gap-2 group h-full justify-end"
                    >
                      <div
                        style={{ height: `${height}%` }}
                        className="w-full bg-indigo-600/80 group-hover:bg-indigo-500 rounded-t transition-all duration-300"
                      />
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Quick Stats / Recent Activity Panel */}
            <div className="p-6 rounded-2xl bg-gray-900/40 border border-gray-800/80 backdrop-blur-xl">
              <h2 className="text-lg font-bold text-white mb-4">
                Quick Actions
              </h2>
              <div className="space-y-3">
                <button className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all shadow-lg shadow-indigo-600/20 text-left flex items-center justify-between">
                  <span>Create New Product</span>
                  <span>+</span>
                </button>
                <button className="w-full py-3 px-4 rounded-xl bg-gray-900 border border-gray-800 hover:bg-gray-800 text-gray-300 text-sm font-medium transition-all text-left flex items-center justify-between">
                  <span>Generate Report</span>
                  <span>📄</span>
                </button>
                <button className="w-full py-3 px-4 rounded-xl bg-gray-900 border border-gray-800 hover:bg-gray-800 text-gray-300 text-sm font-medium transition-all text-left flex items-center justify-between">
                  <span>Invite Team Member</span>
                  <span>✉️</span>
                </button>
              </div>
            </div>
          </div>

          {/* Recent Activity Table */}
          <div className="p-6 rounded-2xl bg-gray-900/40 border border-gray-800/80 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-white">
                Recent Transactions
              </h2>
              <a
                href="#view-all"
                className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
              >
                View All →
              </a>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-400">
                <thead className="text-xs uppercase bg-gray-950/60 text-gray-400 border-b border-gray-800">
                  <tr>
                    <th className="py-3 px-4">Customer</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Amount</th>
                    <th className="py-3 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60">
                  {recentTransactions.map((tx) => (
                    <tr
                      key={tx.id}
                      className="hover:bg-gray-900/30 transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-white">{tx.name}</p>
                        <p className="text-xs text-gray-500">{tx.email}</p>
                      </td>
                      <td className="py-3.5 px-4 text-xs">{tx.date}</td>
                      <td className="py-3.5 px-4 font-medium text-white">
                        {tx.amount}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`text-xs px-2.5 py-1 rounded-full border ${
                            tx.status === "Completed"
                              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                              : "bg-amber-500/10 border-amber-500/20 text-amber-400"
                          }`}
                        >
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
