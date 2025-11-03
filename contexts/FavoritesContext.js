import React, { createContext, useContext, useState } from 'react';

const FavoritesStateContext = createContext();
const FavoritesActionsContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const addFavorite = (item) => {
    // evitar duplicatas com base em nome
    setFavorites((prev) => {
      if (prev.find((f) => f.id === item.id && f.type === item.type)) return prev;
      return [...prev, item];
    });
  };

  const removeFavorite = (id, type) => {
    setFavorites((prev) => prev.filter((f) => !(f.id === id && f.type === type)));
  };

  return (
    <FavoritesStateContext.Provider value={favorites}>
      <FavoritesActionsContext.Provider value={{ addFavorite, removeFavorite }}>
        {children}
      </FavoritesActionsContext.Provider>
    </FavoritesStateContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesStateContext);
}

export function useFavoritesActions() {
  return useContext(FavoritesActionsContext);
}

export default FavoritesProvider;
