import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { FontAwesome5 as Icon } from '@expo/vector-icons';

// Telas
import MapScreen from './screens/MapScreen';
import LocationsList from './screens/LocationsList';
import Favorites from './screens/Favorites';
import Merchandise from './screens/Merchandise';
import Services from './screens/Services';
import About from './screens/About';
import { styles } from './styles';

const Drawer = createDrawerNavigator();

import { FavoritesProvider } from './contexts/FavoritesContext';

export default function App() {
  return (
    <FavoritesProvider>
      <NavigationContainer>
      <Drawer.Navigator
        screenOptions={{
          drawerActiveTintColor: '#640badff',
          drawerInactiveTintColor: '#008634ff',
          drawerStyle: {
            backgroundColor: '#8ecca6ff',
            width: '65%',
          },
        }}
      >
        <Drawer.Screen
          name="Mapa"
          component={MapScreen}
          options={{
            drawerIcon: () => <Icon name="map" size={20} color="#007a14" />,
          }}
        />
        <Drawer.Screen
          name="Lista de Locais"
          component={LocationsList}
          options={{
            drawerIcon: () => <Icon name="list-alt" size={20} color="#007a14" />,
          }}
        />
        <Drawer.Screen
          name="Favoritos"
          component={Favorites}
          options={{
            drawerIcon: () => <Icon name="heart" size={20} color="#007a14" />,
          }}
        />
        <Drawer.Screen
          name="Mercadorias"
          component={Merchandise}
          options={{
            drawerIcon: () => <Icon name="gift" size={20} color="#007a14" />,
          }}
        />
        <Drawer.Screen
          name="Serviços"
          component={Services}
          options={{
            drawerIcon: () => <Icon name="tools" size={20} color="#007a14" />,
          }}
        />
        <Drawer.Screen
          name="Sobre"
          component={About}
          options={{
            drawerIcon: () => <Icon name="info-circle" size={20} color="#007a14" />,
          }}
        />
      </Drawer.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
}
