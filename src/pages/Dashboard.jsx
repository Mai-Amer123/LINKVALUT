
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const initialLinks = [
  {
    id: 1,
    title: "React - The Library for Web and Native User Interfaces",
    url: "https://react.dev",
    domain: "react.dev",
    category: "Frontend & React",
    description:
      "React lets you build user interfaces out of individual pieces called components.",
    icon: "⚛",
    favorite: true,
  },
  {
    id: 2,
    title: "Tailwind CSS - Rapidly build modern websites",
    url: "https://tailwindcss.com",
    domain: "tailwindcss.com",
    category: "Frontend & React",
    description:
      "A utility-first CSS framework packed with classes like flex, p-4, text-center and more.",
    icon: "🌊",
    favorite: true,
  },
  {
    id: 3,
    title: "Vite | Next Generation Frontend Tooling",
    url: "https://vite.dev",
    domain: "vite.dev",
    category: "Frontend & React",
    description:
      "Instant server start, lightning fast HMR, and rich features for modern web projects.",
    icon: "V",
    favorite: false,
  },
  {
    id: 4,
    title: "Lucide Icons",
    url: "https://lucide.dev",
    domain: "lucide.dev",
    category: "Frontend & React",
    description:
      "Beautiful and consistent icon toolkit made by the community. Open-source and lightweight.",
    icon: "✦",
    favorite: false,
  },
  {
    id: 5,
    title: "OpenAI Platform Documentation",
    url: "https://platform.openai.com",
    domain: "platform.openai.com",
    category: "AI & Tools",
    description:
      "Explore developer resources, tutorials, API docs, and dynamic examples.",
    icon: "◎",
    favorite: true,
  },
  {
    id: 6,
    title: "Hugging Face - Models",
    url: "https://huggingface.co",
    domain: "huggingface.co",
    category: "AI & Tools",
    description:
      "Discover, download, and test thousands of open-source machine learning models.",
    icon: "🤗",
    favorite: false,
  },
  {
    id: 7,
    title: "Patterns of Distributed Systems",
    url: "https://martinfowler.com",
    domain: "martinfowler.com",
    category: "Reading List",
    description:
      "A catalog of common architectural patterns for building reliable systems.",
    icon: "▤",
    favorite: false,
  },
];

function Dashboard() {
  const navigate = useNavigate();

  const [links, setLinks] = useState(initialLinks);
  const [activeView, setActiveView] = useState("All Bookmarks");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("grid");
  const [sort, setSort] = useState("newest");
  const [darkMode, setDarkMode] = useState(true);

  const categories = [
    "Frontend & React",
    "AI & Tools",
    "Reading List",
  ];

  const filteredLinks = links
    .filter((link) => {
      const matchesSearch =
        link.title.toLowerCase().includes(search.toLowerCase()) ||
        link.url.toLowerCase().includes(search.toLowerCase()) ||
        link.description.toLowerCase().includes(search.toLowerCase());

      const matchesView =
        activeView === "All Bookmarks" ||
        (activeView === "Favorites" && link.favorite) ||
        link.category === activeView;

      return matchesSearch && matchesView;
    })
    .sort((a, b) =>
      sort === "newest" ? b.id - a.id : a.id - b.id
    );

  function addLink() {
    const title = prompt("Enter link title:");
    if (!title) return;

    const url = prompt("Enter link URL:");
    if (!url) return;

    const newLink = {
      id: Date.now(),
      title,
      url: url.startsWith("http") ? url : `https://${url}`,
      domain: url.replace(/^https?:\/\//, "").split("/")[0],
      category: "Frontend & React",
      description: "Your saved bookmark.",
      icon: "🔗",
      favorite: false,
    };

    setLinks([...links, newLink]);
  }

  function toggleFavorite(id) {
    setLinks(
      links.map((link) =>
        link.id === id
          ? { ...link, favorite: !link.favorite }
          : link
      )
    );
  }

  function editLink(link) {
    const newTitle = prompt("Edit title:", link.title);
    if (!newTitle) return;

    setLinks(
      links.map((item) =>
        item.id === link.id
          ? { ...item, title: newTitle }
          : item
      )
    );
  }

  function deleteLink(id) {
    if (window.confirm("Delete this bookmark?")) {
      setLinks(links.filter((link) => link.id !== id));
    }
  }

  function addCollection() {
    const name = prompt("Enter collection name:");

    if (name) {
      alert(
        "Collection name: " +
          name +
          ". Collection creation will be added next."
      );
    }
  }

  function openAll() {
    filteredLinks.forEach((link) => {
      window.open(link.url, "_blank", "noopener,noreferrer");
    });
  }

  function handleLogout() {
    localStorage.removeItem("accessToken");
    navigate("/login", { replace: true });
  }

  return (
    <div className={`dashboard ${darkMode ? "dark" : "light"}`}>
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">▣</span>
          <span>LinkVault</span>
        </div>

        <p className="sidebar-title">SMART VIEWS</p>

        <button
          className={`side-link ${
            activeView === "All Bookmarks" ? "active" : ""
          }`}
          onClick={() => setActiveView("All Bookmarks")}
        >
          <span>▣</span>
          All Bookmarks
          <small>{links.length}</small>
        </button>

        <button
          className={`side-link ${
            activeView === "Favorites" ? "active" : ""
          }`}
          onClick={() => setActiveView("Favorites")}
        >
          <span>☆</span>
          Favorites
          <small>
            {links.filter((link) => link.favorite).length}
          </small>
        </button>

        <div className="collection-heading">
          <p className="sidebar-title">COLLECTIONS</p>
          <button onClick={addCollection}>+ New</button>
        </div>

        {categories.map((category) => (
          <button
            key={category}
            className={`side-link ${
              activeView === category ? "active" : ""
            }`}
            onClick={() => setActiveView(category)}
          >
            <span>▱</span>
            {category}
            <small>
              {links.filter((link) => link.category === category).length}
            </small>
          </button>
        ))}

        <div className="sidebar-bottom">
          <button onClick={handleLogout}>Logout</button>
        </div>
      </aside>

      <main className="dashboard-content">
        <header className="topbar">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search titles, URLs, notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="top-actions">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>

            <button
              className={view === "grid" ? "selected" : ""}
              onClick={() => setView("grid")}
              title="Grid view"
            >
              ▦
            </button>

            <button
              className={view === "list" ? "selected" : ""}
              onClick={() => setView("list")}
              title="List view"
            >
              ☰
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              title="Change theme"
            >
              ☼
            </button>

            <button className="add-button" onClick={addLink}>
              + Add Link
            </button>
          </div>
        </header>

        <section className="bookmarks-section">
          <div className="section-heading">
            <div>
              <h1>{activeView}</h1>
              <p>{filteredLinks.length} bookmarks</p>
            </div>

            <button className="open-all-button" onClick={openAll}>
              ↗ Open All
            </button>
          </div>

          <div className={`links-container ${view}`}>
            {filteredLinks.map((link) => (
              <article className="link-card" key={link.id}>
                <div className={`card-preview preview-${link.id}`}>
                  <span className="preview-icon">{link.icon}</span>

                  {link.id === 2 && (
                    <span className="preview-version">4.3</span>
                  )}
                </div>

                <div className="card-details">
                  <div className="card-domain">
                    <span>🌐</span>
                    <span>{link.domain}</span>
                    <span className="category-tag">
                      {link.category}
                    </span>
                  </div>

                  <h3>{link.title}</h3>
                  <p>{link.description}</p>

                  <div className="card-actions">
                    <button
                      className={
                        link.favorite
                          ? "favorite active"
                          : "favorite"
                      }
                      onClick={() => toggleFavorite(link.id)}
                      title="Favorite"
                    >
                      {link.favorite ? "★" : "☆"}
                    </button>

                    <button
                      onClick={() => editLink(link)}
                      title="Edit"
                    >
                      ✎
                    </button>

                    <button
                      onClick={() => deleteLink(link.id)}
                      title="Delete"
                    >
                      ♧
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredLinks.length === 0 && (
            <div className="empty-message">
              <span>🔎</span>
              <h3>No bookmarks found</h3>
              <p>Try another search or add a new link.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
