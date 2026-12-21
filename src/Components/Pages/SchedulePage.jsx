import React, { useEffect, useState } from "react";
import { useIds } from "../AddList";
import Footer from "./Footer";

const CACHE_KEY = "media_details_cache";

function SchedulePage() {
  const { ids, removeItem } = useIds();
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState([]);
  const [activeTab, setActiveTab] = useState("all"); // "all" | "anime" | "manga"
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    if (!ids.length) {
      setItems([]);
      return;
    }

    const controller = new AbortController();
    const getCacheKey = (entry) => `${entry.type}_${entry.id}`;

    const fetchDetails = async () => {
      const cachedMap = JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");

      // Render cached entries immediately
      setItems(
        ids.map((entry) => cachedMap[getCacheKey(entry)]).filter(Boolean),
      );

      const missingEntries = ids.filter(
        (entry) => !cachedMap[getCacheKey(entry)],
      );
      if (!missingEntries.length) return;

      setLoading(true);
      try {
        for (const entry of missingEntries) {
          if (controller.signal.aborted) return;

          const response = await fetch(
            `https://api.tenrai.org/v1/${entry.type}/${entry.id}`,
            { signal: controller.signal },
          );

          if (!response.ok) {
            console.warn(
              `Skipped ${entry.type} ${entry.id}: HTTP ${response.status}`,
            );
            if (response.status === 404) {
              removeItem(entry.id, entry.type);
            }
            continue;
          }

          const json = await response.json();
          if (json?.data) {
            cachedMap[getCacheKey(entry)] = {
              ...json.data,
              mediaType: entry.type,
            };
            localStorage.setItem(CACHE_KEY, JSON.stringify(cachedMap));

            if (!controller.signal.aborted) {
              setItems(
                ids.map((item) => cachedMap[getCacheKey(item)]).filter(Boolean),
              );
            }
          }

          await new Promise((res) => setTimeout(res, 350));
        }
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

    fetchDetails();
    return () => controller.abort();
  }, [ids, removeItem]);

  const filteredItems = items.filter((item) =>
    activeTab === "all" ? true : item.mediaType === activeTab,
  );

  const animeCount = items.filter((i) => i.mediaType === "anime").length;
  const mangaCount = items.filter((i) => i.mediaType === "manga").length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 text-gray-100">
      {/* Header & Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-[#292d39]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            My Watch & Read Schedule
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            {items.length} {items.length === 1 ? "title" : "titles"} saved in
            your list
          </p>
        </div>

        {/* Filter Pills */}
        <div className="inline-flex p-1 rounded-xl bg-[#151821] border border-[#292d39] self-start">
          {[
            { key: "all", label: `All (${items.length})` },
            { key: "anime", label: `Anime (${animeCount})` },
            { key: "manga", label: `Manga (${mangaCount})` },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition ${
                activeTab === tab.key
                  ? "bg-indigo-600 text-white shadow"
                  : "text-white hover:text-gray-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Loading Indicator */}
      {loading && (
        <div className="mt-6 flex items-center gap-3 text-sm text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-4 py-3 rounded-xl">
          <span className="h-2.5 w-2.5 rounded-full bg-indigo-400 animate-ping" />
          Syncing latest titles from Tenrai...
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredItems.length === 0 && (
        <div className="mt-12 text-center py-16 px-6 rounded-2xl bg-[#151821] border border-dashed border-[#2f3545]">
          <p className="text-lg font-semibold text-gray-200">
            Nothing here yet
          </p>
          <p className="text-sm text-gray-400 mt-1 max-w-md mx-auto">
            Browse the Anime or Manga catalog and click{" "}
            <span className="text-indigo-400 font-medium">+ Add to List</span>{" "}
            to build your schedule.
          </p>
        </div>
      )}

      {/* Cards Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredItems.map((item) => {
          const uniqueKey = `${item.mediaType}-${item.mal_id}`;
          const isExpanded = expandedId === uniqueKey;
          const imageUrl =
            item.images?.webp?.large_image_url ||
            item.images?.jpg?.large_image_url ||
            item.images?.jpg?.image_url;

          return (
            <div
              key={uniqueKey}
              className="group flex flex-col sm:flex-row bg-[#151821] rounded-2xl overflow-hidden border border-[#292d39] hover:border-indigo-500/60 transition shadow-lg"
            >
              {/* Cover Image */}
              <div className="sm:w-36 md:w-40 shrink-0 relative bg-[#1c202b]">
                <img
                  src={imageUrl}
                  alt={item.title}
                  className="w-full h-56 sm:h-full object-cover"
                />
                <span
                  className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wide backdrop-blur-md ${
                    item.mediaType === "anime"
                      ? "bg-indigo-600/90 text-white"
                      : "bg-emerald-600/90 text-white"
                  }`}
                >
                  {item.mediaType}
                </span>
              </div>

              {/* Card Content */}
              <div className="p-4 flex flex-col justify-between flex-1">
                <div>
                  {/* Title & Score */}
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-base font-bold text-white leading-snug line-clamp-2">
                      {item.title_english || item.title}
                    </h2>
                    {item.score && (
                      <span className="shrink-0 px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 border border-amber-400/25 text-xs font-semibold">
                        ★ {item.score}
                      </span>
                    )}
                  </div>

                  {/* Metadata Row */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-gray-400">
                    {item.type && <span>{item.type}</span>}
                    {item.mediaType === "anime" && (
                      <span>• {item.episodes ?? "?"} eps</span>
                    )}
                    {item.mediaType === "manga" && (
                      <span>• {item.chapters ?? "?"} ch</span>
                    )}
                    {item.status && (
                      <span className="text-indigo-300">• {item.status}</span>
                    )}
                  </div>

                  {/* Broadcast Day Badge (for airing/scheduled anime) */}
                  {item.broadcast?.string &&
                    item.broadcast.string !== "Unknown" && (
                      <div className="mt-2 inline-block px-2.5 py-1 rounded-lg bg-[#252936] text-xs text-indigo-300 border border-[#343a4d]">
                        🗓 {item.broadcast.string}
                      </div>
                    )}

                  {/* Genres */}
                  {item.genres?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {item.genres.slice(0, 3).map((genre) => (
                        <span
                          key={genre.mal_id}
                          className="px-2 py-0.5 rounded-full text-[11px] bg-indigo-500/15 text-indigo-300 border border-indigo-400/25"
                        >
                          {genre.name}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Synopsis */}
                  {item.synopsis && (
                    <div className="mt-3">
                      <p
                        className={`text-xs text-gray-400 leading-relaxed ${
                          isExpanded ? "" : "line-clamp-3"
                        }`}
                      >
                        {item.synopsis}
                      </p>
                      <button
                        onClick={() =>
                          setExpandedId(isExpanded ? null : uniqueKey)
                        }
                        className="mt-1 text-[12px] font-medium text-indigo-100 hover:text-indigo-200"
                      >
                        {isExpanded ? "Show less" : "Read more"}
                      </button>
                    </div>
                  )}
                </div>

                {/* Action Footer */}
                <div className="mt-4 pt-3 border-t border-[#242834] flex items-center justify-between gap-2">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-gray-300 hover:text-white transition"
                    >
                      MAL Page ↗
                    </a>
                  ) : (
                    <span />
                  )}

                  <button
                    onClick={() => removeItem(item.mal_id, item.mediaType)}
                    className="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/25 text-xs font-medium transition"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <Footer />
    </div>
  );
}

export default SchedulePage;
