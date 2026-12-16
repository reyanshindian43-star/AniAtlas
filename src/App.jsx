import React, { useState } from "react";
// import AnimeBox from "./Components/AnimeBox";
import Navbar from "./Components/Navbar";
import { Outlet } from "react-router-dom";

function App() {
  const [sfwMode, setSfwMode] = useState(true);
  return (
    <div style={{ backgroundColor: "#0d0f14", minHeight: "100vh" }}>
      <Navbar
        sfwMode={sfwMode}
        setSfwMode={setSfwMode}
        onSearch={(query) =>
          console.log("Searching for:", query, "SFW:", sfwMode)
        }
        onSurpriseSelect={(anime) => alert(`Surprise Anime: ${anime.title}`)}
      />

      <Outlet />
      {/* <AnimeBox /> */}
    </div>
  );
}

export default App;
