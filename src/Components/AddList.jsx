import { createContext, useContext, useState, useEffect } from "react";

const IdContext = createContext(null);

export function IdProvider({ children }) {
  const [ids, setIds] = useState(() => {
    const storedIds = localStorage.getItem("animeIds");
    if (!storedIds) return [];

    // Normalize any old number-only entries into { id, type } objects
    return JSON.parse(storedIds).map((entry) =>
      typeof entry === "object" && entry !== null
        ? entry
        : { id: entry, type: "anime" },
    );
  });

  useEffect(() => {
    localStorage.setItem("animeIds", JSON.stringify(ids));
  }, [ids]);

  const pushItem = (id, type = "anime") => {
    setIds((prev) =>
      prev.some((item) => item.id === id && item.type === type)
        ? prev
        : [...prev, { id, type }],
    );
  };

  const removeItem = (id, type = "anime") => {
    setIds((prev) =>
      prev.filter((item) => !(item.id === id && item.type === type)),
    );
  };

  return (
    <IdContext.Provider value={{ ids, pushItem, removeItem }}>
      {children}
    </IdContext.Provider>
  );
}

export function useIds() {
  const context = useContext(IdContext);
  if (!context) {
    throw new Error("useIds must be used inside an IdProvider");
  }
  return context;
}
