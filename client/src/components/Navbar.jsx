// export default function Navbar() {
//   return (
//     <nav className="navbar">
//       <h1 className="logo">LeadManager</h1>
//       <div className="nav-links">
//         <span>Dashboard</span>
//         <span>Leads</span>
//         <span>Reports</span>
//       </div>
//     </nav>
//   );
// }

export default function Navbar({ activePage, setActivePage }) {
  return (
    <nav className="navbar">
      <h1 className="logo">LeadManager</h1>

      <div className="nav-links">
        <span
          className={activePage === "dashboard" ? "active" : ""}
          onClick={() => setActivePage("dashboard")}
        >
          Dashboard
        </span>

        <span
          className={activePage === "leads" ? "active" : ""}
          onClick={() => setActivePage("leads")}
        >
          Leads
        </span>
      </div>
    </nav>
  );
}

