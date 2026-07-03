import { useState, useEffect, useCallback } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Header from './components/Header'
import './App.css'
import { Search } from 'lucide-react'
import SearchBar from './components/SearchBar'
import PostGrid from './components/PostGrid'
import LoadingState from './components/LoadingState'

const POSTS_API_URL = import.meta.env.VITE_POSTS_API_URL;

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  // const [selectedUserId, setSelectedUserId] = useState("all");


  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(POSTS_API_URL);
      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false)
    }
  }, []);


  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="app">
      <a className="skip-link" href="#posts">
        Skip to posts
      </a>
      <main className="app-container">
        <Header
          displayedCount={20}
          totalCount={20}
          lastUpdated="02-20-26"
        />

        {/* SEARCH CARD */}

        <section className="controls-panel" aria-label="Post controls">
          <div className="controls-heading">
            <div>
              <p className="eyebrow">Explore the collection</p>
              <h2>Find something worth reading</h2>
            </div>
            {/* {hasActiveFilters && (
              <button
                className="clear-button"
                type="button"
                onClick={clearFilters}
              >
                <RotateCcw size={15} aria-hidden="true" />
                Reset filters
              </button>
            )} */}
          </div>

          <div className="controls">
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />
          </div>
          {error ? (
            <div className="error-message" role="alert">
              {error}
            </div>
          )
            : <section id="posts" aria-labelledby="posts-heading">
              {loading ? (
                <LoadingState />
              ) : (
                <PostGrid posts={posts} />
              )}
            </section>
          }
        </section>
      </main>

    </div>
  )
}

export default App
