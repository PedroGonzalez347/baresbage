import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../styles';

export default function About() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sobre o App</Text>
      <Text style={styles.texto}>Este é um aplicativo de guia turístico, onde você pode explorar locais turísticos, adicionar aos favoritos, ver mercadorias e contratar serviços.</Text>
    </View>
  );
}
