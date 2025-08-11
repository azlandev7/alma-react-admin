import { useMemo, useState } from "react";
import LEADS from "../data/leads";   

export default function Leads() {
  const [query, setQuery]   = useState("");
  const [status, setStatus] = useState("Status");
  const [sortBy, setSortBy] = useState("name");
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const showAll = status === "Status" || status === "All";

    const filtered = LEADS.filter(r => {
      const qMatch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.country.toLowerCase().includes(q);
      const sMatch = showAll || r.status === status;
      return qMatch && sMatch;
    });

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === "submittedAt") {
        const cmp = new Date(a.submittedAt) - new Date(b.submittedAt);
        return sortDir === "asc" ? cmp : -cmp;
      }
      const sa = String(a[sortBy] ?? "").toLowerCase();
      const sb = String(b[sortBy] ?? "").toLowerCase();
      const cmp = sa.localeCompare(sb, undefined, { numeric: true });
      return sortDir === "asc" ? cmp : -cmp;
    });

    return sorted;
  }, [query, status, sortBy, sortDir]);


  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const pageRows = rows.slice(start, start + pageSize);

  const fmt = d =>
    new Date(d).toLocaleString(undefined, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "numeric",
      minute: "2-digit",
    });

  const sort = key => {
    setPage(1);
    if (sortBy === key) setSortDir(d => (d === "asc" ? "desc" : "asc"));
    else { setSortBy(key); setSortDir("asc"); }
  };

  return (
    <div className="page">
      {}
      <div className="header">
        <h1 className="title">Leads</h1>

        <div className="filters">
          <div className="search">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 21l-4.3-4.3m1.3-4.7a7 7 0 11-14 0 7 7 0 0114 0z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              className="search-input"
              value={query}
              onChange={e => { setQuery(e.target.value); setPage(1); }}
              placeholder="Search name or country..."
            />
          </div>

          <select
            className="status-select"
            value={status}
            onChange={e => { setStatus(e.target.value); setPage(1); }}
          >
            <option value="Status">Status</option>
            <option value="Pending">Pending</option>
            <option value="Reached Out">Reached Out</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {}
      <div className="card table-card">
        <table className="table">
          <thead>
            <tr>
             <th onClick={() => sort("name")}>
  Name {sortBy==="name" && (sortDir==="asc" ? "↑" : "↓")}
</th>
<th className="submitted" onClick={() => sort("submittedAt")}>
  Submitted {sortBy==="submittedAt" && (sortDir==="asc" ? "↑" : "↓")}
</th>
<th onClick={() => sort("status")}>
  Status {sortBy==="status" && (sortDir==="asc" ? "↑" : "↓")}
</th>
<th className="country" onClick={() => sort("country")}>
  Country {sortBy==="country" && (sortDir==="asc" ? "↑" : "↓")}
</th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map(r => (
              <tr key={r.id}>
                <td>
                  <div style={{display:"flex",flexDirection:"column"}}>
                    <span style={{fontWeight:600}}>{r.name}</span>
                    <span className="muted" style={{fontSize:12}}>{r.email}</span>
                  </div>
                </td>
                <td className="submitted">{fmt(r.submittedAt)}</td>
                <td>{r.status}</td>
                <td className="country">{r.country}</td>
              </tr>
            ))}

            {pageRows.length === 0 && (
              <tr>
                <td colSpan="4" className="muted" style={{textAlign:"center",padding:"36px 0"}}>
                  No leads found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="card-footer">
<div className="pager">
  <button
    className="page-btn"
    disabled={safePage === 1}
    onClick={() => setPage(safePage - 1)}
    aria-label="Previous page"
  >‹</button>

  {Array.from({ length: totalPages }, (_, i) => i + 1).map(num => (
    <button
      key={num}
      className={'page-btn ${num === safePage ? "current" : ""}'}
      onClick={() => setPage(num)}
      aria-current={num === safePage ? "page" : undefined}
    >
      {num}
    </button>
  ))}

  <button
    className="page-btn"
    disabled={safePage === totalPages}
    onClick={() => setPage(safePage + 1)}
    aria-label="Next page"
  >›</button>
</div>
        </div>
      </div>
    </div>
  );
}