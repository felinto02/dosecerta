// index.tsx (ou index.js, dependendo do seu projeto)

import 'react-native-gesture-handler'; // DEVE ser o primeiro import
import { AppRegistry } from 'react-native';
import { enableScreens } from 'react-native-screens';
import App from './App';
import { name as appName } from './app.json';

enableScreens(); // ativa telas nativas para navegação

AppRegistry.registerComponent(appName, () => App);
