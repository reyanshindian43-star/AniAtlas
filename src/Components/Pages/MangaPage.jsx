import React, { useEffect, useState } from "react";
import FilterBar from "./filterBar";
import { useIds } from "../AddList";
import Footer from "./Footer";

function MangaPage() {
  const [manga, setManga] = useState([]);
  const [loading, setLoading] = useState(true);
  const [animeLoading, setAnimeLoading] = useState(true);
  const [error, setError] = useState("");

  const { ids, pushItem } = useIds();

  const [filters, setFilters] = useState({
    genre: "All",
    type: "All",
    status: "All",
    sort: "Score",
  });

  useEffect(() => {
    const controller = new AbortController();

    const fetchAnime = async () => {
      setAnimeLoading(true);
      setError("");

      try {
        const params = new URLSearchParams();

        // Genre
        if (filters.genre !== "All") {
          params.set("genres", filters.genre);
        }

        // Format
        if (filters.type !== "All") {
          params.set("type", filters.type);
        }

        // Status
        if (filters.status !== "All") {
          params.set("status", filters.status);
        }

        // Season
        if (filters.season !== "All") {
          params.set("season", filters.season);
        }

        // Sorting
        const sortOptions = {
          Score: {
            order_by: "score",
            sort: "desc",
          },
          Popularity: {
            order_by: "popularity",
            sort: "asc",
          },
          Newest: {
            order_by: "start_date",
            sort: "desc",
          },
          Oldest: {
            order_by: "start_date",
            sort: "asc",
          },
          Title: {
            order_by: "title",
            sort: "asc",
          },
        };

        const selectedSort = sortOptions[filters.sort];

        params.set("order_by", selectedSort.order_by);
        params.set("sort", selectedSort.sort);

        // Other parameters
        params.set("limit", "20");
        params.set("page", "1");
        // params.set("sfw", "true");

        const url = `https://api.tenrai.org/v1/manga?${params.toString()}`;

        console.log("API REQUEST:", url);

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch filtered anime");
        }

        const json = await response.json();

        setManga(json.data || []);
      } catch (error) {
        if (error.name !== "AbortError") {
          // setError(error.message);
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setAnimeLoading(false);
        }
      }
    };

    fetchAnime();

    return () => controller.abort();
  }, [filters]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchManga = async () => {
      // setLoading(true);

      try {
        const response = await fetch(
          "https://api.tenrai.org/v1/manga?limit=20",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch anime");
        }

        const json = await response.json();
        setManga(json.data || null);

        console.log(json.data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchManga();
  }, []);

  const openInNewTab = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div>
      <FilterBar pageType={"Manga"} filters={filters} setFilters={setFilters} />

      {animeLoading && <p className="text-gray-400 mb-4">Loading anime...</p>}
      {error && <p className="text-red-400">{error}</p>}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
        {manga.map((item) => (
          <div
            key={item.mal_id}
            className="bg-[#151821] rounded-xl overflow-hidden border border-[#292d39] hover:border-indigo-500 transition"
          >
            <img
              src={
                item.images?.webp?.large_image_url ||
                item.images?.jpg?.large_image_url
              }
              alt={item.title}
              className="w-full aspect-[3/4] object-cover"
            />

            <div className="p-3">
              <h2 className="text-white font-semibold text-sm line-clamp-2">
                {item.title_english || item.title}
              </h2>

              <div className="flex flex-wrap gap-2 mt-2">
                {item.genres?.map((genre) => (
                  <span
                    key={genre.mal_id}
                    className="px-2 py-1 rounded-full text-xs font-medium
                 bg-indigo-500/20 text-indigo-300
                 border border-indigo-400/30"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
                <span>⭐ {item.score || "N/A"}</span>
                <span>{item.chapters || "?"} chapters</span>
              </div>

              <button
                onClick={() => openInNewTab(item.url)}
                className="w-full mt-3 py-2 rounded-lg  bg-indigo-600 text-gray-200 text-xs transition"
              >
                View Details
              </button>
              <button
                onClick={() => pushItem(item.mal_id, "manga")}
                className="w-full mt-3 py-2 rounded-lg hover:bg-indigo-600 bg-[#252936] text-gray-200 text-xs transition"
              >
                {ids.some(
                  (entry) => entry.id === item.mal_id && entry.type === "manga",
                )
                  ? "✓ Added to List"
                  : "+ Add to List"}
              </button>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}

export default MangaPage;
