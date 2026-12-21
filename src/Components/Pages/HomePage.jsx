import React, { useEffect, useState } from "react";
import { useIds } from "../AddList";
import WeeklySchedule from "./WeeklySchedule";
import Footer from "./Footer";

function HomePage() {
  const [featuredAnime, setFeaturedAnime] = useState(null);
  const [loading, setLoading] = useState(true);

  const [airingAnime, setAiringAnime] = useState(null);
  const [airloading, setAirLoading] = useState(true);

  const [upcomingAnime, setUpcomingAnime] = useState(null);
  const [upcomingloading, setUpcomingLoading] = useState(true);

  const openInNewTab = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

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

        setFeaturedAnime(json.data?.[1] || null);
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

  useEffect(() => {
    const controller = new AbortController();

    const fetchTopAiring = async () => {
      try {
        const response = await fetch(
          "https://api.tenrai.org/v1/top/anime?filter=airing&limit=5&sfw=true",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch anime");
        }

        const json = await response.json();

        setAiringAnime(json.data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setAirLoading(false);
        }
      }
    };

    fetchTopAiring();

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const fetchTopAiring = async () => {
      try {
        const response = await fetch(
          "https://api.tenrai.org/v1/seasons/upcoming?filter=tv&limit=5&sfw=true",
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error("Failed to fetch anime");
        }

        const json = await response.json();

        setUpcomingAnime(json.data);
        console.log("json.data: ", json.data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setUpcomingLoading(false);
        }
      }
    };

    fetchTopAiring();

    return () => controller.abort();
  }, []);

  const { ids, pushItem } = useIds();

  const bannerImage =
    featuredAnime?.trailer?.images?.maximum_image_url ||
    featuredAnime?.images?.webp?.large_image_url ||
    featuredAnime?.images?.jpg?.large_image_url;

  return (
    <main className="min-h-screen bg-[#0d0f14] p-5 md:p-8">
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

      {airloading ? (
        <div className="h-5 w-5 animate-spin rounded-full text center mt-4  border-2 border-indigo-500 border-t-transparent" />
      ) : airingAnime ? (
        <div>
          <div className="section-heading mt-12">
            <span className="section-eyebrow">SEASONAL COLLECTION</span>

            <h2>Top Airing This Season</h2>

            <p>Explore the most popular anime airing this season.</p>

            <div className="heading-line"></div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-8">
            {airingAnime.map((item) => (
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
        </div>
      ) : (
        <p className="text-gray-400">Unable to load featured anime.</p>
      )}

      {upcomingloading ? (
        <div className="h-5 w-5 animate-spin rounded-full text center mt-4  border-2 border-indigo-500 border-t-transparent" />
      ) : upcomingAnime ? (
        <div>
          <div className="section-heading mt-12">
            <span className="section-eyebrow">SEASONAL COLLECTION</span>

            <h2>Upcoming Next Seasons</h2>

            <p>Explore the most popular anime airing next season.</p>

            <div className="heading-line"></div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-8">
            {upcomingAnime.map((item) => (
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
        </div>
      ) : (
        <p className="text-gray-400">Unable to load featured anime.</p>
      )}
      <div className="mt-4">
        <WeeklySchedule />
      </div>
      <Footer />
    </main>
  );
}

export default HomePage;
