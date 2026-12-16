import React from "react";

function FilterBar({ pageType, filters, setFilters }) {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetFilters = () => {
    if (pageType === "Anime") {
      setFilters({
        genre: "All",
        type: "All",
        status: "All",
        season: "All",
        sort: "Score",
      });
    }
    if (pageType === "Manga") {
      setFilters({
        genre: "All",
        type: "All",
        status: "All",
        sort: "Score",
      });
    }
  };

  return (
    <div className="filter-container">
      {/* Genre - shared by Anime and Manga */}
      <select name="genre" value={filters.genre} onChange={handleChange}>
        <option value="All">Genre: All</option>
        <option value="1">Action</option>
        <option value="2">Adventure</option>
        <option value="4">Comedy</option>
        <option value="8">Drama</option>
        <option value="10">Fantasy</option>
        <option value="22">Romance</option>
        <option value="24">Sci-Fi</option>
        <option value="7">Mystery</option>
        <option value="37">Supernatural</option>
        <option value="30">Sports</option>
      </select>
      {/* Type - different for Anime and Manga */}
      {/* Anime Type */}
      {pageType === "Anime" && (
        <select name="type" value={filters.type} onChange={handleChange}>
          <option value="All">Format: All</option>
          <option value="tv">TV</option>
          <option value="movie">Movie</option>
          <option value="ova">OVA</option>
          <option value="special">Special</option>
          <option value="ona">ONA</option>
        </select>
      )}
      {/* Manga Type */}
      {pageType === "Manga" && (
        <select name="type" value={filters.type} onChange={handleChange}>
          <option value="All">Format: All</option>
          <option value="manga">Manga</option>
          <option value="novel">Novel</option>
          <option value="lightnovel">Light Novel</option>
          <option value="oneshot">One-shot</option>
          <option value="doujin">Doujinshi</option>
          <option value="manhwa">Manhwa</option>
          <option value="manhua">Manhua</option>
        </select>
      )}
      {/* Status - different for Anime and Manga */}
      {pageType === "Anime" && (
        <select name="status" value={filters.status} onChange={handleChange}>
          <option value="All">Status: All</option>
          <option value="airing">Airing</option>
          <option value="complete">Complete</option>
          <option value="upcoming">Upcoming</option>
        </select>
      )}
      {pageType === "Manga" && (
        <select name="status" value={filters.status} onChange={handleChange}>
          <option value="All">Status: All</option>
          <option value="publishing">Publishing</option>
          <option value="complete">Complete</option>
          <option value="hiatus">On Hiatus</option>
          <option value="discontinued">Discontinued</option>
        </select>
      )}
      {/* Season - Anime only */}
      {pageType === "Anime" && (
        <select name="season" value={filters.season} onChange={handleChange}>
          <option value="All">Season: All</option>
          <option value="winter">Winter</option>
          <option value="spring">Spring</option>
          <option value="summer">Summer</option>
          <option value="fall">Fall</option>
        </select>
      )}
      {/* Sort - shared by both */}
      <select name="sort" value={filters.sort} onChange={handleChange}>
        <option value="Score">Sort by: Score</option>
        <option value="Popularity">Popularity</option>
        <option value="Newest">Newest</option>
        <option value="Oldest">Oldest</option>
        <option value="Title">Title</option>
      </select>
      <button type="button" onClick={resetFilters}>
        Reset
      </button>
    </div>
  );
}

export default FilterBar;
