import React, { useState } from "react";
import { addMonths, subMonths, startOfMonth, endOfMonth, startOfWeek, endOfWeek, format, isSameMonth, isSameDay, parseISO } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Header from "./Header";
import '../style/calendar.css';

interface Release {
  title: string;
  releaseDate: string; // format: YYYY-MM-DD
}

const releases: Release[] = [
  { title: "Book A", releaseDate: "2025-09-05" },
  { title: "Book B", releaseDate: "2025-09-15" },
  { title: "Book C", releaseDate: "2025-10-20" },
  { title: "Book D", releaseDate: "2026-01-10" },
  // add more releases here
];

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const dateFormat = "d";
  const rows = [];
  let days = [];
  let day = startDate;
  let formattedDate = "";

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      formattedDate = format(day, dateFormat);
      const dayReleases = releases.filter(r => {
        const rDate = parseISO(r.releaseDate);
        return isSameDay(rDate, day);
      });

      days.push(
        <div
          className={`cell ${!isSameMonth(day, monthStart) ? "disabled" : ""}`}
          key={day.toString()}
        >
          <span className="date">{formattedDate}</span>
          {dayReleases.map((r, idx) => (
            <div key={idx} className="release">
              {r.title}
            </div>
          ))}
        </div>
      );
      day = addDays(day, 1);
    }
    rows.push(
      <div className="week" key={day.toString()}>
        {days}
      </div>
    );
    days = [];
  }

  return (
    <div className="app-container">
        <Header />
        <div className="app-body">
            <div className="calendar-container">
            <div className="calendar-header">
                <button onClick={prevMonth}><ChevronLeft /></button>
                <h2>{format(currentMonth, "MMMM yyyy")}</h2>
                <button onClick={nextMonth}><ChevronRight /></button>
            </div>

            <div className="calendar-grid">
                {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d => (
                <div className="day-name" key={d}>{d}</div>
                ))}
                {rows}
            </div>
            </div>
        </div>
    </div>
  );
}

import { addDays } from 'date-fns';