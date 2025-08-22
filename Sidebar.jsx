import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Hamburger */}
      <button className="hamburger" onClick={toggleSidebar}>
        ☰
      </button>

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
        <ul>
          <li><Link to="/iam" onClick={toggleSidebar}>IAM</Link></li>
          <li><Link to="/compliance" onClick={toggleSidebar}>Compliance</Link></li>
          <li><Link to="/alerts" onClick={toggleSidebar}>Alerts</Link></li>
          <li><Link to="/audit-logs" onClick={toggleSidebar}>Audit Logs</Link></li>
          <li><Link to="/data-security" onClick={toggleSidebar}>Data Security</Link></li>
          <li><Link to="/network-security" onClick={toggleSidebar}>Network</Link></li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
