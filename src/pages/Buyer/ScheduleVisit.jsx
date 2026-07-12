import "./ScheduleVisit.css";

function ScheduleVisit() {
  return (
    <div className="visit-container">

      <div className="visit-card">

        <h1>Schedule Property Visit</h1>

        <p>
          Select a date and time to visit the property.
        </p>

        <form className="visit-form">

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="tel"
            placeholder="Phone Number"
          />

          <input
            type="date"
          />

          <input
            type="time"
          />

          <textarea
            rows="4"
            placeholder="Additional Notes"
          ></textarea>

          <button type="submit">
            Book Visit
          </button>

        </form>

      </div>

    </div>
  );
}

export default ScheduleVisit;