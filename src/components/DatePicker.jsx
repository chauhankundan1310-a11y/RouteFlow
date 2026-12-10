import { useEffect, useRef, useState } from "react";
import "./DatePicker.css";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function DatePicker({ name, defaultValue = "", value: controlledValue, onChange }) {
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : internalValue;
  const setValue = (newValue) => {
    setInternalValue(newValue);
    onChange?.(newValue);
  };
  const [viewDate, setViewDate] = useState(() =>
    defaultValue ? new Date(defaultValue) : new Date()
  );
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  const cells = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const selectDay = (day) => {
    const selected = new Date(year, month, day);
    const yyyy = selected.getFullYear();
    const mm = String(selected.getMonth() + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    setValue(`${yyyy}-${mm}-${dd}`);
    setOpen(false);
  };

  const changeMonth = (offset) => {
    setViewDate(new Date(year, month + offset, 1));
  };

  const today = new Date();
  const isToday = (day) =>
    day === today.getDate() &&
    month === today.getMonth() &&
    year === today.getFullYear();

  const isSelected = (day) => {
    if (!value) return false;
    const [vy, vm, vd] = value.split("-").map(Number);
    return day === vd && month === vm - 1 && year === vy;
  };

  const displayValue = value
    ? (() => {
        const [vy, vm, vd] = value.split("-");
        return `${vd}/${vm}/${vy}`;
      })()
    : "";

  return (
    <div className="datepicker" ref={containerRef}>
      <input type="hidden" name={name} value={value} />

      <button
        type="button"
        className={`datepicker-toggle ${value ? "" : "placeholder"}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        {displayValue || "Select date"}
        <span className="calendar-icon">📅</span>
      </button>

      {open && (
        <div className="datepicker-calendar">
          <div className="calendar-header">
            <button type="button" onClick={() => changeMonth(-1)}>‹</button>
            <span>
              {MONTHS[month]} {year}
            </span>
            <button type="button" onClick={() => changeMonth(1)}>›</button>
          </div>

          <div className="calendar-weekdays">
            {WEEKDAYS.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>

          <div className="calendar-days">
            {cells.map((day, index) =>
              day === null ? (
                <span key={`empty-${index}`} className="day empty" />
              ) : (
                <button
                  type="button"
                  key={day}
                  className={`day ${isSelected(day) ? "selected" : ""} ${
                    isToday(day) ? "today" : ""
                  }`}
                  onClick={() => selectDay(day)}
                >
                  {day}
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default DatePicker;
