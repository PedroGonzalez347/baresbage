import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { styles } from '../styles';

export default function Services() {
  const servicos = [
    { id: '1', nome: 'Guia Turístico', descricao: 'Guia experiente para city tour.' },
    { id: '2', nome: 'Transporte Local', descricao: 'Transporte confortável e seguro.' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Serviços</Text>
      <FlatList
        data={servicos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.texto}>{item.nome}</Text>
            <Text style={styles.texto}>{item.descricao}</Text>
          </View>
        )}
      />
    </View>
  );
}
