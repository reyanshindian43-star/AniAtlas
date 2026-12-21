import { useNavigate } from "react-router-dom";

function About() {
  const navigate = useNavigate();

  // Replace these with your actual profile and server URLs
  const githubURL = "https://github.com/reyanshindian43-star/AniAtlas";
  const discordURL = "https://discord.com/invite/KTZHmUWPQ4";

  const technologies = [
    "React 19",
    "React Router 7",
    "Tailwind CSS 4",
    "Vite",
    "JavaScript",
    "Tenrai API",
  ];

  return (
    <div className="w-full min-h-screen px-5 md:px-10 py-16">
      <div className="max-w-5xl mx-auto">
        {/* Page Heading */}
        <div className="mb-14">
          <p className="text-indigo-400 text-sm font-semibold uppercase tracking-[0.25em] mb-3">
            Get to know us
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
            About <span className="text-indigo-500">AniAtlas.</span>
          </h1>

          <p className="text-gray-400 mt-5 max-w-2xl leading-7">
            A place built for anime enthusiasts to discover, explore, and keep
            track of the stories they love.
          </p>
        </div>

        {/* About Project */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-5">
            About the Project
          </h2>

          <div className="border-l-2 border-indigo-500 pl-6 space-y-4">
            <p className="text-gray-400 leading-8">
              AniAtlas is an anime and manga discovery platform designed to make
              exploring the world of Japanese animation and storytelling a more
              enjoyable experience.
            </p>

            <p className="text-gray-400 leading-8">
              From discovering popular and upcoming anime to exploring manga,
              checking seasonal releases, and managing your personal watchlist,
              AniAtlas brings everything together in one place.
            </p>

            <p className="text-gray-400 leading-8">
              This project is continuously evolving, with a focus on creating a
              smooth experience, a clean interface, and useful features for
              anime fans.
            </p>
          </div>
        </section>

        {/* Creator */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-5">
            Meet the Creator
          </h2>

          <div className="border border-white/10 rounded-2xl p-7 md:p-9">
            <p className="text-indigo-400 text-sm font-medium mb-3">
              THE PERSON BEHIND ANIATLAS
            </p>

            <h3 className="text-3xl font-bold text-white mb-4">B. Reyansh</h3>

            <p className="text-gray-400 leading-8 max-w-3xl">
              Hi! I'm Reyansh, the developer and creator behind AniAtlas. I
              built this project out of an interest in anime and web
              development.
              <br />
              <br />
              AniAtlas is my solo development project and an opportunity for me
              to learn, experiment, and turn ideas into a functional web
              application. Every feature is part of that journey.
            </p>

            {/* Social Buttons */}
            <div className="flex flex-wrap gap-4 mt-7">
              <a
                href={githubURL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all duration-300 hover:-translate-y-1"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.67-3.75-1.32-3.75-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.14a10.64 10.64 0 0 1 5.57 0c2.13-1.44 3.06-1.14 3.06-1.14.61 1.54.23 2.68.12 2.96.72.78 1.14 1.78 1.14 3 0 4.28-2.61 5.22-5.1 5.5.4.35.76 1.03.76 2.08V22c0 .29.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
                GitHub
                <span>↗</span>
              </a>

              <a
                href={discordURL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-xl border border-indigo-500/40 hover:border-indigo-400 hover:bg-indigo-500/10 text-indigo-300 font-semibold text-sm transition-all duration-300 hover:-translate-y-1"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path d="M19.27 5.34A18.2 18.2 0 0 0 14.8 3.96a.07.07 0 0 0-.08.04c-.19.34-.4.78-.55 1.13a16.7 16.7 0 0 0-5.02 0c-.15-.36-.37-.79-.56-1.13a.08.08 0 0 0-.08-.04 18.15 18.15 0 0 0-4.47 1.38.07.07 0 0 0-.03.03C1.16 9.52.38 13.57.77 17.57a.09.09 0 0 0 .03.06 18.3 18.3 0 0 0 5.48 2.76.08.08 0 0 0 .09-.03c.42-.58.79-1.19 1.1-1.83a.08.08 0 0 0-.04-.11 12.1 12.1 0 0 1-1.72-.82.08.08 0 0 1-.01-.13c.12-.09.23-.19.34-.28a.08.08 0 0 1 .08-.01c3.6 1.65 7.5 1.65 11.05 0a.08.08 0 0 1 .08.01c.11.1.22.19.34.28a.08.08 0 0 1-.01.13c-.55.32-1.12.6-1.72.82a.08.08 0 0 0-.04.11c.32.64.69 1.25 1.1 1.83a.08.08 0 0 0 .09.03 18.25 18.25 0 0 0 5.49-2.76.09.09 0 0 0 .03-.06c.46-4.62-.77-8.64-3.25-12.2a.07.07 0 0 0-.03-.03ZM8.4 14.7c-1.08 0-1.97-.99-1.97-2.2s.87-2.2 1.97-2.2c1.11 0 1.99 1 1.97 2.2 0 1.21-.87 2.2-1.97 2.2Zm7.28 0c-1.08 0-1.97-.99-1.97-2.2s.86-2.2 1.97-2.2c1.1 0 1.99 1 1.97 2.2 0 1.21-.87 2.2-1.97 2.2Z" />
                </svg>
                Discord
                <span>↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-3">
            Technologies Used
          </h2>

          <p className="text-gray-400 text-sm mb-7">
            The technologies and tools powering AniAtlas.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {technologies.map((tech) => (
              <div
                key={tech}
                className="border border-white/10 rounded-xl px-5 py-5 text-center hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all duration-300"
              >
                <span className="text-gray-200 text-sm font-semibold">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* API Credits */}
        <section className="border border-white/10 rounded-2xl p-7 md:p-9 mb-10">
          <h2 className="text-xl font-bold text-white mb-3">
            Data & API Credits
          </h2>

          <p className="text-gray-400 text-sm leading-7">
            AniAtlas uses the Tenrai API to retrieve anime and manga
            information. Special thanks to Tenrai for providing the data that
            helps power this project.
          </p>

          <a
            href="https://tenrai.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex mt-4 text-indigo-400 hover:text-indigo-300 text-sm font-semibold transition-colors"
          >
            Visit Tenrai API ↗
          </a>
        </section>

        {/* Bottom Navigation */}
        <div className="flex justify-center">
          <button
            onClick={() => navigate("/anime")}
            className="px-7 py-3 rounded-xl border border-white/10 hover:border-indigo-500/50 text-gray-300 hover:text-white text-sm font-semibold transition-all duration-300"
          >
            ← Back to Explore Anime
          </button>
        </div>
      </div>
    </div>
  );
}

export default About;
