import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";

import App from "./App.jsx";
import AnimePage from "./Components/Pages/AnimePage.jsx";
import MangaPage from "./Components/Pages/MangaPage.jsx";

import { IdProvider } from "./Components/AddList.jsx";
import AboutPage from "./Components/Pages/AboutPage.jsx";
import SchedulePage from "./Components/Pages/SchedulePage.jsx";
import HomePage from "./Components/Pages/HomePage.jsx";

// Import or create your page components
// import AnimePage from './pages/AnimePage.jsx';
// import MangaPage from './pages/MangaPage.jsx';
// import SeasonalPage from './pages/SeasonalPage.jsx';
// import SchedulePage from './pages/SchedulePage.jsx';
// import NewsPage from './pages/NewsPage.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // App should render <Navbar /> and <Outlet />
    children: [
      {
        index: true,
        element: <HomePage />, // Replace with <AnimePage />
      },
      {
        // index: true,
        path: "anime",
        element: <AnimePage />, // Replace with <AnimePage />
      },
      {
        path: "manga",
        element: <MangaPage />, // Replace with <MangaPage />
      },
      {
        path: "schedule",
        element: <SchedulePage />, // Replace with <SeasonalPage />
      },
      {
        path: "about",
        element: <AboutPage />, // Replace with <SchedulePage />
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <IdProvider>
      <RouterProvider router={router} />
    </IdProvider>
  </StrictMode>,
);
