import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "https://api.tenrai.org/v1/schedules";

const weekDays = [
  { label: "Mon", value: "monday" },
  { label: "Tue", value: "tuesday" },
  { label: "Wed", value: "wednesday" },
  { label: "Thu", value: "thursday" },
  { label: "Fri", value: "friday" },
  { label: "Sat", value: "saturday" },
  { label: "Sun", value: "sunday" },
];

function getWeekDates() {
  const today = new Date();
  const monday = new Date(today);

  const day = today.getDay();
  monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));

  return weekDays.map((item, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);

    return { ...item, date };
  });
}

function WeeklySchedule() {
  const navigate = useNavigate();

  const [weekDates] = useState(getWeekDates);

  const [selectedDay, setSelectedDay] = useState(() => {
    const today = new Date().getDay();
    return today === 0 ? 6 : today - 1;
  });

  const [animeList, setAnimeList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchSchedule = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams({
          filter: weekDays[selectedDay].value,
          time_zone: "Asia/Kolkata",
          sfw: "true",
          limit: "100",
        });

        const response = await fetch(`${API_URL}?${params.toString()}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch airing schedule.");
        }

        const result = await response.json();

        setAnimeList(Array.isArray(result.data) ? result.data : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          setAnimeList([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchSchedule();

    return () => controller.abort();
  }, [selectedDay]);

  const selectedDate = weekDates[selectedDay].date;

  const formattedDate = selectedDate
    .toLocaleDateString("en-IN", {
      weekday: "short",
      month: "short",
      day: "numeric",
    })
    .toUpperCase();

  const openAnime = (url) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className="weekly-schedule">
      {/* Header */}
      <header className="schedule-header">
        <div className="schedule-heading">
          <div className="calendar-icon">
            <i className="fa-regular fa-calendar"></i>
          </div>

          <div>
            <h3>Weekly Airing Schedule</h3>
            <p>Discover what's airing this week</p>
          </div>
        </div>

        <div className="schedule-timezone">
          <i className="fa-regular fa-clock"></i>
          IST
        </div>
      </header>

      {/* Week Selector */}
      <nav className="schedule-days">
        {weekDates.map((day, index) => (
          <button
            type="button"
            key={day.value}
            className={`day-btn ${selectedDay === index ? "active" : ""}`}
            onClick={() => setSelectedDay(index)}
            aria-pressed={selectedDay === index}
          >
            <span>{day.label}</span>
            <small>{day.date.getDate()}</small>
          </button>
        ))}
      </nav>

      {/* Selected Day Heading */}
      <div className="schedule-date">
        <div>
          <span className="date-dot"></span>
          <span className="date-label">{formattedDate}</span>
        </div>

        <span className="schedule-count">
          {loading ? "Loading..." : `${animeList.length} anime airing`}
        </span>
      </div>

      {/* Anime Cards */}
      <div className="schedule-card-grid">
        {loading ? (
          <div className="schedule-message">
            <i className="fa-solid fa-circle-notch fa-spin"></i>
            Loading airing schedule...
          </div>
        ) : error ? (
          <div className="schedule-message error">
            <i className="fa-solid fa-triangle-exclamation"></i>
            {error}
          </div>
        ) : animeList.length > 0 ? (
          animeList.map((anime) => {
            const poster =
              anime.images?.webp?.large_image_url ||
              anime.images?.webp?.image_url ||
              anime.images?.jpg?.large_image_url ||
              anime.images?.jpg?.image_url ||
              anime.images?.webp?.small_image_url ||
              anime.images?.jpg?.small_image_url;

            return (
              <article
                className="schedule-card"
                key={anime.mal_id ?? anime.title}
                onClick={() => openAnime(anime.url)}
                role={anime.url ? "link" : undefined}
                tabIndex={anime.url ? 0 : undefined}
                onKeyDown={(event) => {
                  if (
                    anime.url &&
                    (event.key === "Enter" || event.key === " ")
                  ) {
                    event.preventDefault();
                    openAnime(anime.url);
                  }
                }}
              >
                {/* Poster */}
                <div className="schedule-card-poster">
                  {poster ? (
                    <img
                      src={poster}
                      alt={anime.title || "Anime poster"}
                      loading="lazy"
                    />
                  ) : (
                    <div className="poster-placeholder">
                      <i className="fa-solid fa-image"></i>
                    </div>
                  )}

                  <span className="poster-overlay"></span>

                  <span className="airing-time-badge">
                    <i className="fa-regular fa-clock"></i>
                    {anime.broadcast?.time || "TBA"}
                  </span>
                </div>

                {/* Card Information */}
                <div className="schedule-card-info">
                  <h4>{anime.title_english || anime.title}</h4>

                  <p className="schedule-broadcast">
                    <i className="fa-regular fa-calendar"></i>
                    {anime.broadcast?.string ||
                      "Broadcast information unavailable"}
                  </p>

                  <div className="schedule-card-footer">
                    <span className="airing-status">
                      <span></span>
                      Scheduled
                    </span>

                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </div>
                </div>
              </article>
            );
          })
        ) : (
          <div className="schedule-message">
            <i className="fa-regular fa-calendar-xmark"></i>
            No anime scheduled for this day.
          </div>
        )}
      </div>

      {/* Footer */}
      <button
        type="button"
        className="full-schedule-btn"
        onClick={() => navigate("/schedule")}
      >
        View Your Favs
        <i className="fa-solid fa-arrow-right"></i>
      </button>
    </section>
  );
}

export default WeeklySchedule;
