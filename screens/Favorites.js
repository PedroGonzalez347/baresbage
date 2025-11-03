import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, Platform, ToastAndroid } from 'react-native';
import { styles } from '../styles';
import { useFavorites, useFavoritesActions } from '../contexts/FavoritesContext';

export default function Favorites() {
  const favoritos = useFavorites();
  const { removeFavorite } = useFavoritesActions();

  const showMessage = (msg) => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.SHORT);
    } else {
      Alert.alert(msg);
    }
  };

  // remover por botão simples (mantido abaixo)

  const handleRemove = (item) => {
    removeFavorite(item.id, item.type);
    showMessage(`${item.name} removido dos favoritos`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meus Favoritos</Text>
      <FlatList
        data={favoritos}
        keyExtractor={(item) => `${item.type}-${item.id}`}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardSubtitle}>{item.type}</Text>
            <TouchableOpacity onPress={() => handleRemove(item)} style={styles.removeButton}>
              <Text style={styles.removeButtonText}>Remover</Text>
            </TouchableOpacity>
          </View>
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
