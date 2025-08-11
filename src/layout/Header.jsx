import SearchInput from "../components/SearchInput";

export default function Header({ title = "Leads", query, onQuery }) {
  return (
    <div className="header">
      <h1 className="title">{title}</h1><br></br>

      {/* tools now sit BELOW the title */}
      <div className="filters">
  <SearchInput
    value={query}
    onChange={onQuery}
    placeholder="Search name or country..."
  />

  <select className="status-select">
    <option value="">Status</option>
    <option value="pending">Pending</option>
    <option value="reached">Reached Out</option>
    <option value="converted">Converted</option>
  </select>
</div>
    </div>
  );
}