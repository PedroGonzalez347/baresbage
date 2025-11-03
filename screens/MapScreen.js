import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert, Platform, ToastAndroid, Modal, Pressable } from 'react-native';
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

  const showMessage = (msg) => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.SHORT);
    } else {
      Alert.alert(msg);
    }
  };

  const toggleFavorite = (item) => {
    const already = isFavorited(item);
    if (already) {
      removeFavorite(item.id, item.type);
      showMessage(`${item.name} removido dos favoritos`);
    } else {
      addFavorite(item);
      showMessage(`${item.name} adicionado aos favoritos`);
    }
  };

  // botão simples para alternar favorito
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedLocal, setSelectedLocal] = useState(null);

  const openLocalModal = (local) => {
    setSelectedLocal(local);
    setModalVisible(true);
  };

  const closeLocalModal = () => {
    setSelectedLocal(null);
    setModalVisible(false);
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
            onPress={() => openLocalModal(local)}
          >
            <Callout tooltip>
              <View style={{ width: 220, backgroundColor: 'white', padding: 8, borderRadius: 8 }}>
                <Text style={{ fontWeight: 'bold' }}>{local.nome}</Text>
                <Text>Toque no marcador para abrir o menu.</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      {/* Modal mais confiável para interações (botões) */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={closeLocalModal}
      >
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ width: '90%', backgroundColor: 'white', borderRadius: 8, padding: 16 }}>
            <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 8 }}>{selectedLocal?.nome}</Text>
            <Text style={{ marginBottom: 12 }}>Itens disponíveis:</Text>
            {(sampleMenu[selectedLocal?.id] || []).map((item) => (
              <View key={item.id} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 }}>
                <View>
                  <Text style={{ color: '#007a14' }}>{item.type}: {item.name}</Text>
                </View>
                <TouchableOpacity onPress={() => { toggleFavorite(item); }} style={{ paddingHorizontal: 12, paddingVertical: 6 }}>
                  <Text style={{ color: isFavorited(item) ? '#c00' : '#007a14' }}>{isFavorited(item) ? 'Desfavoritar' : 'Favoritar'}</Text>
                </TouchableOpacity>
              </View>
            ))}

            <Pressable onPress={closeLocalModal} style={{ marginTop: 12, alignSelf: 'flex-end' }}>
              <Text style={{ color: '#007a14' }}>Fechar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
