import React, { useState, useEffect } from "react";
import { useIds } from "../AddList";
import FilterBar from "./filterBar";
import Footer from "./Footer";

function AnimePage() {
  const [featuredAnime, setFeaturedAnime] = useState(null);
  const [loading, setLoading] = useState(true);

  const [anime, setAnime] = useState([]);
  const [animeLoading, setAnimeLoading] = useState(false);
  const [error, setError] = useState("");

  const { ids, pushItem } = useIds();

  const openInNewTab = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // const currentStyle = stylesById[anime.map((item) => item)] || defaultStyle;

  const [filters, setFilters] = useState({
    genre: "All",
    type: "All",
    status: "All",
    season: "All",
    sort: "Score",
  });

  // FETCH FEATURED ANIME
  useEffect(() => {
    const controller = new AbortController();

    const fetchTopAiring = async () => {
      try {
        const response = await fetch(
          "https://api.tenrai.org/v1/top/anime?filter=airing&limit=2&sfw=true",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch anime");
        }

        const json = await response.json();

        setFeaturedAnime(json.data?.[0] || null);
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

    fetchTopAiring();

    return () => controller.abort();
  }, []);

  // FETCH FILTERED ANIME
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

        const url = `https://api.tenrai.org/v1/anime?${params.toString()}`;

        console.log("API REQUEST:", url);

        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to fetch filtered anime");
        }

        const json = await response.json();

        setAnime(json.data || []);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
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

  const bannerImage =
    featuredAnime?.trailer?.images?.maximum_image_url ||
    featuredAnime?.images?.webp?.large_image_url ||
    featuredAnime?.images?.jpg?.large_image_url;

  return (
    <main className="min-h-screen bg-[#0d0f14] p-5 md:p-8">
      {/* HERO BANNER */}

      {loading ? (
        <div className="h-[340px] bg-[#151821] animate-pulse rounded-2xl" />
      ) : featuredAnime ? (
        <section className="relative min-h-[380px] p-6 md:p-8 overflow-hidden rounded-2xl border border-[#292d39] bg-[#151821] flex items-center">
          <div className="absolute inset-0 md:left-[35%]">
            <img
              src={bannerImage}
              alt={featuredAnime.title}
              className="w-full h-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#151821] via-[#151821]/80 to-transparent" />

            <div className="absolute inset-0 bg-gradient-to-t from-[#151821]/60 to-transparent md:hidden" />
          </div>

          <div className="relative z-10 w-full md:w-[55%] p-6 md:p-10">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-indigo-600 text-white text-xs font-bold uppercase mb-4">
              TOP AIRING
            </span>

            <h1 className="text-3xl md:text-4xl font-bold text-rose-600 mb-4">
              {featuredAnime.title_english || featuredAnime.title}
            </h1>

            <div className="flex flex-wrap items-center gap-2 mb-4">
              {featuredAnime.score && (
                <span className="text-amber-400 text-xs">
                  ⭐ {featuredAnime.score}
                </span>
              )}

              {featuredAnime.genres?.slice(0, 3).map((genre) => (
                <span
                  key={genre.mal_id}
                  className="px-2.5 py-1 rounded-full bg-[#252936] text-gray-300 text-[11px]"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            <p className="text-gray-300 text-sm line-clamp-3 max-w-md mb-7">
              {featuredAnime.synopsis || "No synopsis available."}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={featuredAnime.url}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm"
              >
                ▶ View Details
              </a>

              <button
                onClick={() => pushItem(featuredAnime.mal_id, "anime")}
                className="px-5 py-2.5 rounded-lg bg-[#252936] text-gray-200 text-sm border border-[#383e50]"
              >
                {ids.some(
                  (item) =>
                    item.id === featuredAnime.mal_id && item.type === "anime",
                )
                  ? "✓ Added to List"
                  : "+ Add to List"}
              </button>
            </div>
          </div>
        </section>
      ) : (
        <p className="text-gray-400">Unable to load featured anime.</p>
      )}

      {/* FILTER BAR */}

      <FilterBar pageType={"Anime"} filters={filters} setFilters={setFilters} />

      {/* ANIME GRID */}

      <section className="mt-5">
        {animeLoading && <p className="text-gray-400 mb-4">Loading anime...</p>}

        {error && <p className="text-red-400">{error}</p>}

        {!animeLoading && !error && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {anime.map((item) => (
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
                    <span>{item.episodes || "?"} eps</span>
                  </div>

                  <button
                    onClick={() => pushItem(item.mal_id, "manga")}
                    className="w-full mt-3 py-2 rounded-lg hover:bg-indigo-600 bg-[#252936] text-gray-200 text-xs transition"
                  >
                    {ids.some(
                      (entry) =>
                        entry.id === item.mal_id && entry.type === "manga",
                    )
                      ? "✓ Added to List"
                      : "+ Add to List"}
                  </button>

                  <button
                    onClick={() => openInNewTab(item.url)}
                    className="w-full mt-3 py-2 rounded-lg  bg-indigo-600 text-gray-200 text-xs transition"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!animeLoading && !error && anime.length === 0 && (
          <p className="text-gray-400 text-center py-10">No anime found.</p>
        )}
      </section>
      <Footer />
    </main>
  );
}

export default AnimePage;
