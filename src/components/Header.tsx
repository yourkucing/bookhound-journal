import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <Link to="/">
        <h1 className="logo">Bookhound</h1>
      </Link>
      <input
        type="text"
        placeholder="Search books..."
        className="search-input"
      />
      <div className="header-actions">
        <button className="nav-btn">Import</button>
        <Link to="/bookshelves">
          <button className="nav-btn">Bookshelves</button>
        </Link>
        <Link to="/newrelease">
          <button className="nav-btn">New Releases</button>
        </Link>
        <button className="profile-btn">Profile</button>
      </div>
    </header>
  );
}
