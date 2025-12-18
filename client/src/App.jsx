// import Navbar from "./components/Navbar";
// import AddLead from "./components/AddLead";
// import LeadList from "./components/LeadList";

// export default function App() {
//   return (
//     <>
//       <Navbar />
//       <div className="container">
//         <AddLead />
//         <LeadList />
//       </div>
//     </>
//   );
// }

import { useState } from "react";
import Navbar from "./components/Navbar";
import AddLead from "./components/AddLead";
import LeadList from "./components/LeadList";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <>
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <div className="container">
        {activePage === "dashboard" && <AddLead />}
        {activePage === "leads" && <LeadList />}
      </div>
    </>
  );
}

