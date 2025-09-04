import React from "react";
import { BookOpen, CalendarDays, Quote } from "lucide-react";
import { Link } from "react-router-dom";
import '../App.css';
import Header from "./Header";

export default function HomePage() {
  return (
    <div className="app-container">
      <Header />

      <div className="app-body">
        {/* Hero / Stats */}
        <section className="hero">
          <div className="stats-card">
            <h2>Your Reading Stats</h2>
            <div className="stats-grid">
              <div>
                <p className="stats-highlight">12</p>
                <p>Books this year</p>
              </div>
              <div>
                <p className="stats-highlight">3</p>
                <p>Books this month</p>
              </div>
              <div>
                <p className="stats-highlight">4.2</p>
                <p>Avg Rating</p>
              </div>
              <div>
                <p className="stats-highlight">720 pages</p>
                <p>Longest Book</p>
              </div>
            </div>
          </div>
        </section>

        {/* Shelves */}
        <section className="section">
          <h2 className="section-title">
            <BookOpen size={20} /> Your Shelves
          </h2>
          <div className="shelves-grid">
            {["Want to Read", "Read"].map((shelf) => (
              <div key={shelf} className="shelf-card">
                <h3>{shelf}</h3>
                <div className="book-row">
                  {[1, 2, 3].map((b) => (
                    <div key={b} className="book-cover">Cover</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Releases */}
        <section className="section">
          <h2 className="section-title">
            <CalendarDays size={20} /> Upcoming Releases
          </h2>
          <div className="releases-grid">
            {[1, 2, 3, 4].map((r) => (
              <div key={r} className="release-card">
                <div className="release-cover"></div>
                <h3>Book Title</h3>
                <p className="release-date">Release: Sep 2025</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quotes Preview */}
        <section className="section">
          <h2 className="section-title">
            <Quote size={20} /> Favorite Quotes
          </h2>
          <div className="quotes-grid">
            {[1, 2].map((q) => (
              <div key={q} className="quote-card">
                “A reader lives a thousand lives before he dies.”
                <p className="quote-author">— George R.R. Martin</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
