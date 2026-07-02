function InvoiceModal({ invoice, onClose }) {
  if (!invoice) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Invoice Details</h2>

        <p><strong>Invoice:</strong> {invoice.invoice}</p>
        <p><strong>Amount:</strong> {invoice.amount}</p>
        <p><strong>GST:</strong> {invoice.gst}</p>
        <p><strong>Method:</strong> {invoice.method}</p>
        <p><strong>Status:</strong> {invoice.status}</p>

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default InvoiceModal;