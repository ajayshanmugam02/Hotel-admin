import {
  FiEye,
  FiDownload,
  FiRotateCcw,
} from "react-icons/fi";

function BillingTable({
  invoices,
  setInvoices,
  onView,
}) {
  // Download Invoice
  const handleDownload = (item) => {
    const text = `
Invoice : ${item.invoice}

Amount : ${item.amount}

GST : ${item.gst}

Method : ${item.method}

Status : ${item.status}
`;

    const blob = new Blob([text], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `${item.invoice}.txt`;
    a.click();

    URL.revokeObjectURL(url);
  };

  // Refund Invoice
  const handleRefund = (item) => {
    const confirmRefund = window.confirm(
      "Refund this invoice?"
    );

    if (!confirmRefund) return;

    const updatedInvoices = invoices.map((invoice) =>
      invoice.id === item.id
        ? { ...invoice, status: "Refunded" }
        : invoice
    );

    setInvoices(updatedInvoices);
  };

  return (
    <div className="billing-table">
      <table>

        <thead>
          <tr>
            <th>Invoice #</th>
            <th>Amount</th>
            <th>GST</th>
            <th>Method</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {invoices.map((item) => (

            <tr key={item.id}>

              <td>
                <span className="invoice-number">
                  {item.invoice}
                </span>
              </td>

              <td>₹{Number(item.amount).toLocaleString("en-IN")}</td>

<td>₹{Number(item.gst).toLocaleString("en-IN")}</td>

              <td>{item.method}</td>

              <td>
                <span
                  className={`status ${item.status.toLowerCase()}`}
                >
                  {item.status}
                </span>
              </td>

              <td>

                {/* View */}

                <button
                  className="action-btn"
                  onClick={() => onView(item)}
                >
                  <FiEye />
                </button>

                {/* Download */}

                <button
                  className="action-btn"
                  onClick={() => handleDownload(item)}
                >
                  <FiDownload />
                </button>

                {/* Refund */}

                <button
                  className="refund-btn"
                  onClick={() => handleRefund(item)}
                  disabled={item.status === "Refunded"}
                >
                  <FiRotateCcw />

                  {item.status === "Refunded"
                    ? "Refunded"
                    : "Refund"}
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>
    </div>
  );
}

export default BillingTable;