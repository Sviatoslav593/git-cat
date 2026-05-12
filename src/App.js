import { useEffect, useState } from "react";
import {
  FaGithub,
  FaCodeBranch,
  FaUsers,
  FaLink,
  FaUser,
  FaSearch,
} from "react-icons/fa";
import "./App.css";

const USERNAME = "octocat";

function App() {
  const [activePage, setActivePage] = useState("repositories");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadGitHubData() {
      try {
        const userResponse = await fetch(
          `https://api.github.com/users/${USERNAME}`,
        );
        const reposResponse = await fetch(
          `https://api.github.com/users/${USERNAME}/repos`,
        );
        const followersResponse = await fetch(
          `https://api.github.com/users/${USERNAME}/followers`,
        );
        const subscriptionsResponse = await fetch(
          `https://api.github.com/users/${USERNAME}/subscriptions`,
        );

        const userData = await userResponse.json();
        const reposData = await reposResponse.json();
        const followersData = await followersResponse.json();
        const subscriptionsData = await subscriptionsResponse.json();

        setUser(userData);
        setRepos(reposData);
        setFollowers(followersData);
        setSubscriptions(subscriptionsData);
      } catch (error) {
        console.error("GitHub API error:", error);
      } finally {
        setLoading(false);
      }
    }

    loadGitHubData();
  }, []);

  const filteredRepos = repos.filter((repo) =>
    repo.name.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) {
    return <div className="loader">Loading GitCat...</div>;
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="profile">
          <img src={user.avatar_url} alt={user.login} className="avatar" />
          <h2>{user.name || user.login}</h2>
          <p>{user.login}</p>
        </div>

        <nav className="menu">
          <button
            className={activePage === "repositories" ? "active" : ""}
            onClick={() => setActivePage("repositories")}
          >
            <FaCodeBranch /> Repositories
          </button>

          <button
            className={activePage === "followers" ? "active" : ""}
            onClick={() => setActivePage("followers")}
          >
            <FaUsers /> Followers
          </button>

          <button
            className={activePage === "subscriptions" ? "active" : ""}
            onClick={() => setActivePage("subscriptions")}
          >
            <FaLink /> Subscriptions
          </button>

          <button
            className={activePage === "about" ? "active" : ""}
            onClick={() => setActivePage("about")}
          >
            <FaUser /> About
          </button>
        </nav>

        <div className="footer">GL JS 2020</div>
      </aside>

      <main className="main">
        <section className="top">
          <div className="welcome">
            <span>Welcome to</span>
            <strong>GitCat</strong>
            <FaGithub className="cat-icon" />
          </div>

          <div className="stats">
            <p>
              Received events <b>{user.public_repos}</b>
            </p>
            <p>
              Followers <b>{user.followers}</b>
            </p>
            <p>
              Forks{" "}
              <b>{repos.reduce((sum, repo) => sum + repo.forks_count, 0)}</b>
            </p>
          </div>
        </section>

        {activePage === "repositories" && (
          <section className="card">
            <div className="card-header">
              <div>
                <h3>Repositories</h3>
                <p>Overview of GitHub repos</p>
              </div>

              <div className="search">
                <input
                  type="text"
                  placeholder="Search repo..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
                <FaSearch />
              </div>
            </div>

            <div className="table">
              <div className="table-row table-head">
                <span>Owner</span>
                <span>Name</span>
                <span>Description</span>
                <span>Forks</span>
                <span>Private</span>
              </div>

              {filteredRepos.map((repo) => (
                <div className="table-row" key={repo.id}>
                  <span className="owner">
                    <FaGithub />
                    {user.login}
                  </span>
                  <span>{repo.name}</span>
                  <span>{repo.description || "No description"}</span>
                  <span>{repo.forks_count}</span>
                  <span>{repo.private ? "true" : "false"}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {activePage === "followers" && (
          <section className="card">
            <h3>Followers</h3>
            <div className="grid">
              {followers.map((follower) => (
                <a
                  href={follower.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="user-card"
                  key={follower.id}
                >
                  <img src={follower.avatar_url} alt={follower.login} />
                  <p>{follower.login}</p>
                </a>
              ))}
            </div>
          </section>
        )}

        {activePage === "subscriptions" && (
          <section className="card">
            <h3>Subscriptions</h3>
            <div className="table">
              {subscriptions.map((repo) => (
                <div className="table-row simple" key={repo.id}>
                  <span>{repo.full_name}</span>
                  <span>{repo.description || "No description"}</span>
                  <a href={repo.html_url} target="_blank" rel="noreferrer">
                    Open
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        {activePage === "about" && (
          <section className="card about">
            <h3>About user</h3>
            <p>
              <b>Login:</b> {user.login}
            </p>
            <p>
              <b>Name:</b> {user.name || "No name"}
            </p>
            <p>
              <b>Company:</b> {user.company || "No company"}
            </p>
            <p>
              <b>Location:</b> {user.location || "No location"}
            </p>
            <p>
              <b>Public repositories:</b> {user.public_repos}
            </p>
            <p>
              <b>Followers:</b> {user.followers}
            </p>
            <p>
              <b>GitHub:</b>{" "}
              <a href={user.html_url} target="_blank" rel="noreferrer">
                {user.html_url}
              </a>
            </p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
