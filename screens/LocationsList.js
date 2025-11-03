import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert } from 'react-native';
import { styles } from '../styles';

export default function LocationsList() {
  const locais = [
    { id: '1', nome: 'Cristo Redentor', descricao: 'Uma das sete maravilhas do mundo!' },
    { id: '2', nome: 'Pão de Açúcar', descricao: 'Vista incrível do Rio de Janeiro.' },
  ];

  const mostrarDescricao = (nome, descricao) => {
    Alert.alert(nome, descricao);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Locais Turísticos</Text>
      <FlatList
        data={locais}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => mostrarDescricao(item.nome, item.descricao)}>
            <View style={styles.card}>
              <Text style={styles.texto}>{item.nome}</Text>
              <Text style={styles.texto}>{item.descricao}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
