import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const insets = useSafeAreaInsets();
  
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const colors = {
    primary: '#054f77',
    secondary: '#0A7AB8',
    cardBackground: '#ffffff',
    textPrimary: '#054f77',
    textSecondary: 'rgba(255, 255, 255, 0.7)',
    white: '#ffffff',
  };

  const menuButtons = [
    { id: 1, title: 'Cadastrar Medicamento', icon: '➕', colors: ['#FF9E44', '#FF7A00'], screen: 'CadastroMedicamento' },
    { id: 2, title: 'Ver Alertas', icon: '🔔', colors: ['#FF4081', '#FF0000'] },
    { id: 3, title: 'Controle de Estoque', icon: '📦', colors: ['#2196F3', '#0D47A1'] },
    { id: 4, title: 'Histórico', icon: '📋', colors: ['#9C27B0', '#6A1B9A'] },
    { id: 5, title: 'Buscar Medicamento', icon: '🔍', colors: ['#00C9A7', '#00796B'] },
    { id: 6, title: 'Sobre o App', icon: 'ℹ️', colors: ['#607D8B', '#455A64'] ,screen: 'Sobre' },
  ];

  const handleButtonPress = (screenName?: keyof RootStackParamList) => {
    if (screenName) {
      navigation.navigate(screenName);
    } else {
      console.log('Botão pressionado. Navegação não definida.');
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.background, { backgroundColor: colors.primary }]} />
      <View style={[styles.backgroundGradient, {
        backgroundColor: colors.secondary
      }]} />

      <View style={[styles.contentContainer, { paddingTop: insets.top + 80 }]}>
        <Animated.View style={[styles.logoWrapper, { opacity: fadeAnim }]}>
          <Image
            source={require('../../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Image
            source={require('../../assets/images/nomeApp.png')}
            style={styles.nomeApp}
            resizeMode="contain"
          />
        </Animated.View>

        <View style={styles.buttonGrid}>
          {menuButtons.map((button) => (
            <TouchableOpacity
              key={button.id}
              style={styles.button}
              onPress={() => handleButtonPress(button.screen as keyof RootStackParamList)}
            >
              <View style={[styles.iconContainer, {
                backgroundColor: button.colors[0],
              }]}>
                <Text style={styles.icon}>{button.icon}</Text>
              </View>
              <Text style={[styles.buttonText, { color: colors.textPrimary }]}>{button.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>Sua saúde em primeiro lugar!</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.9,
  },
  backgroundGradient: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.7,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingBottom: 15, 
    paddingHorizontal: '5%',
  },
  logoWrapper: {
    height: 150,
    borderRadius: 20,
    marginBottom: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    overflow: 'hidden',
    padding: 0,
  },
  logo: {
    width: '50%',
    height: '40%',
    margin: 0,
  },
  nomeApp: {
    width: '80%',
    height: '40%',
    margin: 0,
  },
  buttonGrid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  button: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginBottom: 12,
    flexDirection: 'column',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  icon: {
    fontSize: 28,
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  footer: {
    paddingVertical: 60,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    fontWeight: '500',
  },
});

export default HomeScreen;
