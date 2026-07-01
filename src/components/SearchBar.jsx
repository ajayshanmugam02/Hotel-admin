import { FiSearch } from "react-icons/fi";

function SearchBar({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  onExport,
}) {
  return (
    <div className="table-toolbar">

      {/* Search */}
      <div className="search-input">
        <FiSearch />

        <input
          type="text"
          placeholder="Search Invoice Number..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Status Filter */}
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option value="All">All Status</option>
        <option value="Paid">Paid</option>
        <option value="Pending">Pending</option>
        <option value="Refunded">Refunded</option>
      </select>

      {/* Export */}
      <button
  className="export-btn"
  onClick={onExport}
>
  Export
</button>

    </div>
  );
}

export default SearchBar;