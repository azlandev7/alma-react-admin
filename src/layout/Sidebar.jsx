import { NavLink } from "react-router-dom";
import logo from "../assets/alma.logo.jpg";  // ← your image

export default function Sidebar(){
  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <div className="logo">
          <img className="logo-img" src={logo} alt="almà" /><br></br>
        </div>

        <nav className="nav">
          <NavLink to="/leads" className={({isActive}) => "link"+(isActive?" active":"")}>Leads</NavLink>
          <NavLink to="/settings" className={({isActive}) => "link"+(isActive?" active":"")}>Settings</NavLink>
        </nav>
      </div>

      <div className="link" style={{display:"flex",alignItems:"center",gap:8}}>
        <div style={{width:36,height:36,borderRadius:"50%",background:"#111827",color:"#fff",display:"grid",placeItems:"center",fontWeight:700}}>A</div>
        Admin
      </div>
    </aside>
  );
}