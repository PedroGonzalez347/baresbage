import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert } from 'react-native';
import { styles } from '../styles';

export default function LocationsList() {
  const locais = [
    { id: '1', nome: 'Brewpub 168', descricao: 'Brewpub local com excelentes cervejas artesanais.' },
    { id: '2', nome: 'Pub Bar', descricao: 'Bar aconchegante com chopp gelado e petiscos.' },
    { id: '3', nome: 'Cathedral Pub', descricao: 'Pub próximo à catedral com cerveja local e porções.' },
    { id: '4', nome: 'Pub das Gurias', descricao: 'Bar descontraído com música ao vivo e pratos regionais.' },
    { id: '5', nome: 'O Bar Do Futebol', descricao: 'Bar temático de futebol, bom para ver jogos e tomar uma cerveja.' },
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
