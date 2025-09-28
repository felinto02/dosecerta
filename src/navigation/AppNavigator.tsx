import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from '../screens/SplashScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import HomeScreen from '../screens/HomeScreen';
import CadastroMedicamento from '../screens/CadastroMedicamento';
import SobreScreen from '../screens/SobreScreen';
import TermosDeUsoScreen from '../screens/TermosDeUsoScreen';
import LGPDScreen from '../screens/LGPDScreen';

export type RootStackParamList = {
  Splash: undefined;
  Welcome: undefined;
  Home: undefined;
  CadastroMedicamento: undefined;
  Sobre: undefined;
  TermosDeUso: undefined;
  LGPD: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator 
      initialRouteName="Splash" 
      screenOptions={{
        headerShown: true,
        headerTransparent: true,
        headerStyle: {
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: 'white',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 18,
          textShadowColor: 'rgba(0, 0, 0, 0.5)',
          textShadowOffset: { width: 0, height: 1 },
          textShadowRadius: 2,
        },
        headerTitleAlign: 'center',
      }}
    >
      <Stack.Screen 
        name="Splash" 
        component={SplashScreen} 
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="Welcome" 
        component={WelcomeScreen} 
        options={{ headerShown: false }}
      />
      <Stack.Screen 
        name="Home" 
        component={HomeScreen}
        options={{ title: 'Menu Inicial' }}
      />
      <Stack.Screen 
        name="CadastroMedicamento" 
        component={CadastroMedicamento}
        options={{ title: 'Cadastro de Medicamento' }}
      />
      <Stack.Screen
        name='Sobre'
        component={SobreScreen}
        options={{ title: 'Sobre' }}      
      />
      <Stack.Screen
        name='TermosDeUso'
        component={TermosDeUsoScreen}
        options={{ title: 'Termos de Uso' }}      
      />
      <Stack.Screen
        name='LGPD'
        component={LGPDScreen}
        options={{ title: 'LGPD' }}      
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
