import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { styles } from '../styles';

export default function Merchandise() {
  const mercadorias = [
    { id: '1', nome: 'Camiseta Brewpub 168', preco: 'R$ 70,00' },
    { id: '2', nome: 'Caneca Pub Bar', preco: 'R$ 35,00' },
    { id: '3', nome: 'Boné Cathedral Pub', preco: 'R$ 45,00' },
    { id: '4', nome: 'Camiseta Pub das Gurias', preco: 'R$ 65,00' },
    { id: '5', nome: 'Cachecol O Bar Do Futebol', preco: 'R$ 40,00' },
    { id: '6', nome: 'Adesivo coleção Caminhos (pack)', preco: 'R$ 15,00' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mercadorias</Text>
      <FlatList
        data={mercadorias}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.texto}>{item.nome}</Text>
            <Text style={styles.texto}>Preço: {item.preco}</Text>
          </View>
        )}
      />
    </View>
  );
}
