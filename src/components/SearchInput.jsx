export default function SearchInput({value, onChange, placeholder="Search..." }){
  return (
    <div className="search">
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21 21l-4.3-4.3m1.3-4.7a7 7 0 11-14 0 7 7 0 0114 0z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
      <input value={value||""} onChange={e=>onChange?.(e.target.value)} placeholder={placeholder} />
    </div>
  );
}