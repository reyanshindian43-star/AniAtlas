import { useNavigate } from "react-router-dom";

function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="w-full border-t border-white/10 text-gray-400 mt-4">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-extrabold tracking-tight text-white mb-4">
              Ani<span className="text-indigo-500">Atlas</span>
            </h2>

            <p className="text-sm leading-7 max-w-md text-gray-400">
              Your ultimate destination to explore the world of anime and manga.
              Discover new favorites, keep track of your watchlist, and explore
              endless stories.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              <span className="text-xs tracking-wider uppercase text-gray-500">
                Explore. Discover. Experience.
              </span>
            </div>

            <div className="mt-4">
              <a
                href="https://discord.gg/KTZHmUWPQ4"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#5865F2] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#4752C4]"
              >
                {/* Discord SVG Icon */}
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
                Join our Discord
              </a>
            </div>
            <div className="mt-4">
              <a
                href="https://github.com/reyanshindian43-star/AniAtlas"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 hover:text-white"
              >
                {/* GitHub SVG Icon */}
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                View on GitHub
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-5">Explore</h3>

            <ul className="space-y-3 text-sm">
              <li>
                <button
                  onClick={() => navigate("/anime")}
                  className="hover:text-indigo-400 transition-colors"
                >
                  Anime
                </button>
              </li>

              <li>
                <button
                  onClick={() => navigate("/manga")}
                  className="hover:text-indigo-400 transition-colors"
                >
                  Manga
                </button>
              </li>

              <li>
                <button
                  onClick={() => navigate("/schedule")}
                  className="hover:text-indigo-400 transition-colors"
                >
                  Schedule
                </button>
              </li>

              <li>
                <button
                  onClick={() => navigate("/about")}
                  className="hover:text-indigo-400 transition-colors"
                >
                  About
                </button>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-5">
              About AniAtlas
            </h3>

            <p className="text-sm leading-6 mb-5">
              Made for anime and manga enthusiasts who love discovering
              something new.
            </p>

            <button
              onClick={() => navigate("/about")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group"
            >
              About Us
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-7 flex flex-col md:flex-row justify-between items-center gap-5">
          {/* Copyright */}
          <p className="text-xs text-gray-500 text-center md:text-left">
            © {new Date().getFullYear()} AniAtlas. All rights reserved.
          </p>

          {/* API Credits */}
          <p className="text-xs text-gray-500 text-center">
            Anime and manga data powered by{" "}
            <a
              href="https://tenrai.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
            >
              Tenrai API
            </a>
            .
          </p>

          <p className="text-xs text-gray-500">Built with passion for anime.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
