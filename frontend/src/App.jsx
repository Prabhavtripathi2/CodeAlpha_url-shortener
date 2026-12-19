
import { useState, useEffect } from "react";
import "./App.css";
 const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
function App() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [shortCode, setShortCode] = useState("");
  const [clicks, setClicks] = useState(null);
  const [statsLoading, setStatsLoading] = useState(false);
  const [urlHistory, setUrlHistory] = useState([]);
  const [copiedHistoryId, setCopiedHistoryId] = useState(null);

  const fetchUrlHistory = async () => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/urls`
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error("Failed to fetch URL history");
      }

      setUrlHistory(result.data);

    } catch (error) {
      console.error(error.message);
    }
  };
  useEffect(() => {
    fetchUrlHistory();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setShortUrl("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/urls/shorten`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            originalUrl: originalUrl
          })
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.errors?.join(", ") ||
          result.message ||
          "Something went wrong"
        );
      }

      setShortUrl(result.data.shortUrl);
      fetchUrlHistory();

      setShortCode(result.data.shortCode);
      setClicks(null);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2000);

    } catch (error) {
      setError("Unable to copy the URL.");
    }
  };

  const handleAnalytics = async () => {
    setStatsLoading(true);
    setError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/urls/${shortCode}/stats`
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to fetch analytics"
        );
      }

      setClicks(result.data.clicks);

    } catch (error) {
      setError(error.message);
    } finally {
      setStatsLoading(false);
    }
  };

  const handleHistoryCopy = async (shortCode, id) => {
    try {
      const shortUrl = `${API_BASE_URL}/${shortCode}`;

      await navigator.clipboard.writeText(shortUrl);

      setCopiedHistoryId(id);

      setTimeout(() => {
        setCopiedHistoryId(null);
      }, 2000);

    } catch (error) {
      console.error("Unable to copy URL:", error);
    }
  };



  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">LinkSnap.</h2>
        <span className="nav-text">Simple URL Shortener</span>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <span className="tagline">SHORTEN. SHARE. TRACK.</span>

          <h1>
            Short links.
            <br />
            <span>Big possibilities.</span>
          </h1>

          <p className="description">
            Transform long URLs into short, shareable links.
            Track clicks and manage your links effortlessly.
          </p>

          <form className="url-form" onSubmit={handleSubmit}>
            <input
              type="url"
              placeholder="Paste your long URL here..."
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Shortening..." : "Shorten URL"}
            </button>
          </form>

          <p className="helper-text">
            Fast, simple and free URL shortening.
          </p>

          {loading && <p>Creating your short URL...</p>}

          {error && (
            <div className="error-box">
              <span className="error-icon">!</span>
              <p>{error}</p>
            </div>
          )}

          {shortUrl && (
            <div className="result-box">
              <h3>Your shortened URL is ready!</h3>

              <div className="result-content">
                <a href={shortUrl} target="_blank" rel="noreferrer">
                  {shortUrl}
                </a>

                <button onClick={handleCopy} type="button">
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
            
          )}
           <div className="analytics-section">
          <button
            type="button"
            onClick={handleAnalytics}
            disabled={statsLoading}
          >
            {statsLoading ? "Loading..." : "View Analytics"}
          </button>

          {clicks !== null && (
            <p>
              Total Clicks: <strong>{clicks}</strong>
            </p>
          )}
        </div>
        </div>

      </main>

      <section className="history-section">
        <div className="history-container">
          <h2>Your Recent Links</h2>
          <p className="history-description">
            Your 10 most recently created shortened URLs.
          </p>

          {urlHistory.length === 0 ? (
            <p className="empty-history">
              No shortened URLs yet. Create your first one!
            </p>
          ) : (
            <div className="history-list">
              {urlHistory.map((url) => (
                <div className="history-item" key={url._id}>
                  <div className="history-details">
                    <a
                      href={url.originalUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {url.originalUrl}
                    </a>

                    <a
                      href={url.shortUrl || `${API_BASE_URL}/${url.shortCode}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {`${API_BASE_URL}/${url.shortCode}`}
                    </a>
                  </div>

                  <button
                    type="button"
                    className="history-copy-btn"
                    onClick={() => handleHistoryCopy(url.shortCode, url._id)}
                  >
                    {copiedHistoryId === url._id ? "Copied!" : "Copy"}
                  </button>

                  <div className="history-clicks">
                    <strong>{url.clicks}</strong>
                    <span>Clicks</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <footer>
        Built with React, Express.js and MongoDB.
      </footer>
    </div>
  );
}

export default App;
