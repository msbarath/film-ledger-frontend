// Watchlist context for managing movie watchlist
import { createContext, useContext, useState, useEffect } from 'react';

const WatchlistContext = createContext();

export const useWatchlist = () => {
  const context = useContext(WatchlistContext);
  if (!context) throw new Error('useWatchlist must be used within WatchlistProvider');
  return context;
};

export const WatchlistProvider = ({ children }) => {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('filmledger_watchlist');
    if (stored) {
      try {
        setWatchlist(JSON.parse(stored));
      } catch (error) {
        localStorage.removeItem('filmledger_watchlist');
      }
    }
  }, []);

  const addToWatchlist = (movie) => {
    const exists = watchlist.find(item => item.id === movie.id);
    if (exists) return false;
    const newWatchlist = [...watchlist, { ...movie, addedAt: new Date().toISOString() }];
    setWatchlist(newWatchlist);
    localStorage.setItem('filmledger_watchlist', JSON.stringify(newWatchlist));
    return true;
  };

  const updateMovieJournal = (movieId, journalData) => {
    const newWatchlist = watchlist.map(item => 
      item.id === movieId ? { ...item, journal: journalData } : item
    );
    setWatchlist(newWatchlist);
    localStorage.setItem('filmledger_watchlist', JSON.stringify(newWatchlist));
  };

  const removeFromWatchlist = (movieId) => {
    const newWatchlist = watchlist.filter(item => item.id !== movieId);
    setWatchlist(newWatchlist);
    localStorage.setItem('filmledger_watchlist', JSON.stringify(newWatchlist));
  };

  const isInWatchlist = (movieId) => watchlist.some(item => item.id === movieId);

  return (
    <WatchlistContext.Provider value={{ watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist, updateMovieJournal }}>
      {children}
    </WatchlistContext.Provider>
  );
};
