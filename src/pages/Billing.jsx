import "../styles/billing.css";
import { useState } from "react";

import { invoices } from "../data/billingData";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import DashboardCard from "../components/DashboardCard";
import SearchBar from "../components/SearchBar";
import BillingTable from "../components/BillingTable";
import InvoiceModal from "../components/InvoiceModal";

function Billing() {
  const [invoiceData, setInvoiceData] = useState(invoices);

  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState("All");

  // Search + Filter
  const filteredInvoices = invoiceData.filter((invoice) => {
    const matchesSearch = invoice.invoice
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      invoice.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Export CSV
  const handleExport = () => {
    const headers = [
      "Invoice",
      "Amount",
      "GST",
      "Method",
      "Status",
    ];

    const rows = filteredInvoices.map((invoice) => [
      invoice.invoice,
      invoice.amount,
      invoice.gst,
      invoice.method,
      invoice.status,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "billing-report.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  return (
    <div className="billing-layout">
      <Sidebar />

      <div className="billing-content">

        {/* Top Section */}
        <div className="top-section">
          <div className="page-title">
            <h1>Billing</h1>
            <p>Invoices, GST and payments</p>
          </div>

          <Header />
        </div>

        {/* Dashboard Cards */}
        <div className="cards-container">
          <DashboardCard
            title="Today's Collected"
            value="₹48,250"
            subtitle="+12%"
          />

          <DashboardCard
            title="GST Collected"
            value="₹8,685"
            subtitle="18%"
          />

          <DashboardCard
            title="Pending Invoices"
            value="9"
            subtitle="₹14,250"
          />

          <DashboardCard
            title="Refunds Today"
            value="₹1,420"
            subtitle="1 Invoice"
          />
        </div>

        {/* Search & Filter */}
        <SearchBar
          search={search}
          setSearch={setSearch}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          onExport={handleExport}
        />

        {/* Billing Table */}
        <div className="table-container">
          <BillingTable
            invoices={filteredInvoices}
            setInvoices={setInvoiceData}
            onView={setSelectedInvoice}
          />
        </div>

        {/* Invoice Modal */}
        <InvoiceModal
          invoice={selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
        />
      </div>
    </div>
  );
}

export default Billing;