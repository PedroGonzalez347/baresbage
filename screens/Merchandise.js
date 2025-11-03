import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { styles } from '../styles';

export default function Merchandise() {
  const mercadorias = [
    { id: '1', nome: 'Camiseta Cristo Redentor', preco: 'R$ 50,00' },
    { id: '2', nome: 'Caneca Pão de Açúcar', preco: 'R$ 30,00' },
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
