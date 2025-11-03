import React, { useRef } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { styles } from '../styles';
import { useFavorites, useFavoritesActions } from '../contexts/FavoritesContext';

export default function Favorites() {
  const favoritos = useFavorites();
  const { removeFavorite } = useFavoritesActions();

  const lastTapRef = useRef({});
  const DOUBLE_DELAY = 300;
  const handleDoubleTapRemove = (item) => {
    const key = `${item.type}-${item.id}`;
    const now = Date.now();
    const last = lastTapRef.current[key] || 0;
    if (now - last < DOUBLE_DELAY) {
      removeFavorite(item.id, item.type);
    }
    lastTapRef.current[key] = now;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meus Favoritos</Text>
      <FlatList
        data={favoritos}
        keyExtractor={(item) => `${item.type}-${item.id}`}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleDoubleTapRemove(item)}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardSubtitle}>{item.type}</Text>
              <TouchableOpacity onPress={() => removeFavorite(item.id, item.type)} style={styles.removeButton}>
                <Text style={styles.removeButtonText}>Remover</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={() => (
          <View style={styles.card}>
            <Text>Nenhum favorito ainda.</Text>
          </View>
        )}
      />
    </View>
  );
}
