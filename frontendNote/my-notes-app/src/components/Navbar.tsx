import React from "react";

interface NavbarProps {
  onSignOut?: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onSignOut }) => (
  <nav className="navbar navbar-expand-lg" style={{ background: 'transparent', boxShadow: 'none' }}>
    <div className="container">
      {/* No title */}
      <div className="flex-grow-1" />
      {onSignOut && (
        <button className="btn btn-outline-primary ms-auto" onClick={onSignOut} style={{ marginTop: 40 }}>
          Sign Out
        </button>
      )}
    </div>
  </nav>
);

export default Navbar;
