import React, { useEffect, useState } from 'react';
import NavBar from './components/NavBar';
import Header from './components/Header';
import TrendingSection from './components/Trending';
import ExplorerSection from './components/Explore';
import MovieModal from './components/MovieModal';
import Footer from './components/Footer';
import useTheme from './hooks/useTheme';
import './App.css';
import { getTrendingMovies } from './api/tmdb';

const TMDB_API_KEY = "a7051d32351cee4b3d15188e46b50c08";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [trending, setTrending] = useState([]);
  const [mainMovies, setMainMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const data = await getTrendingMovies('week');
        setTrending(data.results ? data.results.slice(0, 10) : []);
      } catch (e) {
        console.error('Failed to load trending:', e);
        setTrending([]);
      }
    })();
  }, []);

  useEffect(() => {
    setLoading(true);
    if (!searchTerm.trim()) {
      fetch(`https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=${TMDB_API_KEY}`)
        .then(res => res.json())
        .then(data => setMainMovies(data.results || []))
        .finally(() => { setLoading(false); setSearching(false); });
    } else {
      fetch(`https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(searchTerm)}`)
        .then(res => res.json())
        .then(data => setMainMovies(data.results || []))
        .finally(() => { setLoading(false); setSearching(true); });
    }
  }, [searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchTerm(searchTerm.trim());
  };

  const clearSearch = () => {
    setSearchTerm("");
    setSearching(false);
  };

  return (
    <div className={`app ${theme}`}>
      <NavBar
        theme={theme}
        toggleTheme={toggleTheme}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        handleSearch={handleSearch}
        searching={searching}
        clearSearch={clearSearch}
      />

      <Header theme={theme} />

      <TrendingSection
        trending={trending}
        theme={theme}
        setSelectedMovie={setSelectedMovie}
      />

      <ExplorerSection
        mainMovies={mainMovies}
        loading={loading}
        searching={searching}
        searchTerm={searchTerm}
        theme={theme}
        setSelectedMovie={setSelectedMovie}
      />

      {selectedMovie && (
        <MovieModal
          selectedMovie={selectedMovie}
          setSelectedMovie={setSelectedMovie}
          theme={theme}
        />
      )}

      <Footer theme={theme} />
    </div>
  );
}
