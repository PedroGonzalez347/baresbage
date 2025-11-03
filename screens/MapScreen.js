import React, { useRef } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import MapView, { Marker, Callout } from 'react-native-maps';
import { styles } from '../styles';
import { useFavorites, useFavoritesActions } from '../contexts/FavoritesContext';

export default function MapScreen() {
  const locais = [
    { id: 1, nome: 'Brewpub 168', latitude: -31.329543595720715, longitude: -54.110418552146854 },
    { id: 2, nome: 'Pub Bar', latitude: -31.327417866215978, longitude: -54.10128017378434 },
    { id: 3, nome: 'Cathedral Pub', latitude: -31.334822184279105, longitude: -54.104238743004764 },
    { id: 4, nome: 'Pub das Gurias', latitude: -31.31301164888577, longitude: -54.106715448440134 },
    { id: 5, nome: 'O Bar Do Futebol', latitude: -31.33456, longitude: -54.10251 }
  ];

  // Exemplo simples de menu por local (poderia vir de API)
  const sampleMenu = {
    1: [
      { id: 'b1', type: 'Bebida', name: 'Ipa Artesanal' },
      { id: 'c1', type: 'Comida', name: 'Hambúrguer' },
    ],
    2: [
      { id: 'b2', type: 'Bebida', name: 'Chopp' },
    ],
    3: [
      { id: 'b3', type: 'Bebida', name: 'Cerveja Local' },
      { id: 'c3', type: 'Comida', name: 'Porção de Torresmo' },
    ],
    4: [
      { id: 'b4', type: 'Bebida', name: 'Caipirinha' },
      { id: 'c4', type: 'Comida', name: 'Truta Grelhada' },
      { id: 'c4b', type: 'Comida', name: 'Escondidinho' },
    ],
    5: [
      { id: 'b5', type: 'Bebida', name: 'Cerveja Long Neck' },
      { id: 'c5', type: 'Comida', name: 'Aperitivo Misto' },
    ],
  };

  const { addFavorite, removeFavorite } = useFavoritesActions();
  const favorites = useFavorites();

  const isFavorited = (item) => !!favorites.find((f) => f.id === item.id && f.type === item.type);

  const toggleFavorite = (item) => {
    if (isFavorited(item)) {
      removeFavorite(item.id, item.type);
    } else {
      addFavorite(item);
    }
  };

  // double-tap detection per item
  const lastTapRef = useRef({});
  const DOUBLE_DELAY = 300; // ms
  const handleDoubleTapToggle = (item) => {
    const key = `${item.type}-${item.id}`;
    const now = Date.now();
    const last = lastTapRef.current[key] || 0;
    if (now - last < DOUBLE_DELAY) {
      // double tap detected
      toggleFavorite(item);
    }
    lastTapRef.current[key] = now;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gastronomia Bagé</Text>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: -31.329543595720715,
          longitude: -54.110418552146854,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {locais.map((local) => (
          <Marker
            key={local.id}
            coordinate={{ latitude: local.latitude, longitude: local.longitude }}
            title={local.nome}
            description={`Visite o ${local.nome}!`}
          >
            <Callout>
              <View style={{ width: 200 }}>
                <Text style={{ fontWeight: 'bold' }}>{local.nome}</Text>
                <Text>Toque para favoritar itens deste local:</Text>
                {(sampleMenu[local.id] || []).map((item) => (
                  <View key={item.id} style={{ paddingVertical: 6 }}>
                    <Text style={{ color: '#007a14' }}>{item.type}: {item.name}</Text>
                    <TouchableOpacity onPress={() => handleDoubleTapToggle(item)} style={{ marginTop: 4 }}>
                      <Text style={{ color: isFavorited(item) ? '#c00' : '#007a14' }}>
                        {isFavorited(item) ? 'Desfavoritar' : 'Favoritar'} (toque 2x)
                      </Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>
    </View>
  );
}
