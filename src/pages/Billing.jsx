import "../styles/billing.css";
import { useState } from "react";
import { invoices } from "../data/billingData";
import DashboardCard from "../components/DashboardCard";
import SearchBar from "../components/SearchBar";
import BillingTable from "../components/BillingTable";
import InvoiceModal from "../components/InvoiceModal";

export default function Billing() {
  const [invoiceData, setInvoiceData] = useState(invoices);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredInvoices = invoiceData.filter((invoice) => {
    const matchesSearch = invoice.invoice
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      invoice.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleExport = () => {
    const headers = ["Invoice", "Amount", "GST", "Method", "Status"];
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

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Dashboard Cards */}
      <div className="cards-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
        <DashboardCard title="Today's Collected" value="₹48,250" subtitle="+12%" />
        <DashboardCard title="GST Collected" value="₹8,685" subtitle="18%" />
        <DashboardCard title="Pending Invoices" value="9" subtitle="₹14,250" />
        <DashboardCard title="Refunds Today" value="₹1,420" subtitle="1 Invoice" />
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
      <div className="table-container" style={{ background: 'var(--surface)', borderRadius: 'var(--radius)', border: '1px solid var(--border)', padding: 20, marginTop: 0 }}>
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
  );
}
