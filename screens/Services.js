import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { styles } from '../styles';

export default function Services() {
  const servicos = [
    { id: '1', nome: 'Guia de Bares (Bar Crawl)', descricao: 'Tour guiado pelos melhores pubs da cidade.' },
    { id: '2', nome: 'Reservas de Mesas', descricao: 'Reserve mesa nos bares parceiros com antecedência.' },
    { id: '3', nome: 'Música ao Vivo', descricao: 'Programação diária com artistas locais e agenda de shows.' },
    { id: '4', nome: 'Catering e Eventos', descricao: 'Serviço de catering para festas e eventos privados nos espaços dos bares.' },
    { id: '5', nome: 'Entrega de Bebidas', descricao: 'Delivery rápido de bebidas e petiscos dos bares parceiros.' },
    { id: '6', nome: 'Transporte Local', descricao: 'Transporte confortável e seguro entre os pontos da rota.' },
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
