import React, { useState, useEffect, useRef } from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";

// const NAV_LINKS = ["Anime", "Manga", "Seasonal", "Schedule", "News"];

const NAV_LINKS = [
  { type: "Anime", to: "/anime" },
  { type: "Manga", to: "/manga" },
  { type: "Schedule", to: "/schedule" },
  { type: "About", to: "/about" },
  // { type: "News", to: "/news" },
];

export default function Navbar({ onSearch, onSurpriseSelect }) {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("");
  // const [searchQuery, setSearchQuery] = useState("");
  // const [loadingRandom, setLoadingRandom] = useState(false);
  // const searchInputRef = useRef(null);

  const [search, setSearch] = useState("");
  const [anime, setAnime] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const searchInputRef = useRef(null);
  const searchWrapperRef = useRef(null);

  // Live search with debounce
  useEffect(() => {
    if (!search.trim()) {
      setAnime([]);
      setSearchLoading(false);
      return;
    }

    const controller = new AbortController();

    const timeout = setTimeout(async () => {
      try {
        setSearchLoading(true);

        const params = new URLSearchParams({
          q: search.trim(),
          limit: "5",
        });

        const response = await fetch(
          `https://api.tenrai.org/v1/anime?${params.toString()}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch anime");
        }

        const result = await response.json();

        setAnime(result.data || []);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
          setAnime([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setSearchLoading(false);
        }
      }
    }, 300);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [search]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchWrapperRef.current &&
        !searchWrapperRef.current.contains(event.target)
      ) {
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Keyboard shortcut and Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
        setSearchOpen(true);
      }

      if (e.key === "Escape") {
        setSearchOpen(false);
        searchInputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const openInNewTab = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };
  // Select an anime
  const handleSelectAnime = (item) => {
    setSearch(item.title_english || item.title);
    setSearchOpen(false);
    openInNewTab(`${item.url}`);

    if (onSearch) {
      onSearch(item);
    }
  };

  // View all search results
  const handleViewAll = () => {
    if (onSearch) {
      onSearch(search);
    }

    setSearchOpen(false);
  };

  // Fetch a random anime from Tenrai API when clicking "Surprise Me"

  // const handleSearchSubmit = (e) => {
  //   e.preventDefault();
  //   if (onSearch) onSearch(searchQuery);
  // };

  return (
    <>
      <header className="ani-navbar">
        <div className="ani-navbar-container">
          {/* Left: Brand Logo */}
          <a href="/" className="ani-logo">
            <div className="ani-logo-icon">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
              </svg>
            </div>
            <span className="ani-logo-text">
              Ani<span className="text-indigo-500">Atlas</span>
            </span>
          </a>

          {/* Center: Navigation Links */}
          <nav className="ani-nav-links">
            {NAV_LINKS.map((link) => (
              <button
                key={link.type}
                className={`ani-nav-item ${activeTab === link.type ? "active" : ""}`}
                onClick={() => (setActiveTab(link.type), navigate(link.to))}
              >
                {link.type}
              </button>
            ))}
          </nav>

          {/* Right: Search, Surprise Me, SFW Toggle */}
          <div className="ani-nav-actions">
            {/* Search Input with ⌘K badge */}

            <div className="ani-search-wrapper" ref={searchWrapperRef}>
              <form
                className={`ani-search-box ${searchOpen ? "search-active" : ""}`}
                onSubmit={(e) => {
                  e.preventDefault();
                  handleViewAll();
                }}
              >
                <svg
                  className="ani-search-icon"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>

                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search anime, manga..."
                  value={search}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setSearchOpen(true);
                  }}
                />

                {search && (
                  <button
                    type="button"
                    className="search-clear"
                    onClick={() => {
                      setSearch("");
                      setAnime([]);
                      setSearchOpen(true);
                      searchInputRef.current?.focus();
                    }}
                  >
                    ×
                  </button>
                )}

                {!search && <kbd className="ani-shortcut-badge">⌘K</kbd>}
              </form>

              {searchOpen && search.trim() && (
                <div className="anime-search-dropdown">
                  {searchLoading ? (
                    <div className="search-message">Searching anime...</div>
                  ) : anime.length > 0 ? (
                    <>
                      <div className="search-results">
                        {anime.map((item) => (
                          <button
                            type="button"
                            className="search-result-item"
                            key={item.mal_id}
                            onClick={() => handleSelectAnime(item)}
                          >
                            <img
                              src={
                                item.images?.webp?.small_image_url ||
                                item.images?.jpg?.image_url
                              }
                              alt={item.title}
                              className="search-result-image"
                            />

                            <div className="search-result-info">
                              <h4>{item.title_english || item.title}</h4>

                              <div className="search-result-meta">
                                {item.episodes && (
                                  <span className="search-episodes">
                                    <span>CC</span> {item.episodes}
                                  </span>
                                )}

                                {item.year && <span>{item.year}</span>}

                                {item.type && <span>{item.type}</span>}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        className="search-view-all"
                        onClick={() => {
                          handleViewAll();
                          openInNewTab("https://myanimelist.net/");
                        }}
                      >
                        View all results →
                      </button>
                    </>
                  ) : (
                    <div className="search-message">No anime found.</div>
                  )}
                </div>
              )}
            </div>

            {/* Surprise Me Button */}

            {/* SFW Mode Toggle Switch */}
          </div>
        </div>
      </header>
    </>
  );
}
