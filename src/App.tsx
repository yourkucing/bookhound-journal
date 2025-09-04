import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomePage from "./components/HomePage";
import BookshelvesPage from "./components/Bookshelves";
import NewRelease from "./components/NewRelease";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/bookshelves" element={<BookshelvesPage />} />
        <Route path="/newrelease" element={<NewRelease />} />
      </Routes>
    </Router>
  );
}
