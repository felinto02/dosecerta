import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity, 
  Linking, 
  Image,
  Animated,
  Easing
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';
import DeviceInfo from 'react-native-device-info';

// Tipos para navegação
type RootStackParamList = {
  Sobre: undefined;
  LGPD: undefined;
  TermosDeUso: undefined;
};

type SobreScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Sobre'>;

const SobreScreen = () => {
  const navigation = useNavigation<SobreScreenNavigationProp>();
  const [version, setVersion] = useState<string>('');
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    // Obter versão do app com react-native-device-info
    const getVersion = async () => {
      const appVersion = DeviceInfo.getVersion();
      const buildNumber = DeviceInfo.getBuildNumber();
      setVersion(`${appVersion} (build ${buildNumber})`);
    };

    getVersion();

    // Animação de entrada
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
      easing: Easing.ease,
    }).start();
  }, [fadeAnim]); // Dependência 'fadeAnim' adicionada para resolver o erro de hook

  const openExternalLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.error('Erro ao abrir link:', error);
    }
  };

  const appIcon = require('../../assets/images/icon.png');

  return (
    <SafeAreaView style={styles.safeAreaContainer} edges={['top', 'right', 'bottom', 'left']}>
      <LinearGradient
        colors={['#054F77', '#0A7AB8', '#0d6ba3']}
        style={styles.container}
      >
        <ScrollView 
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Cabeçalho com logo */}
          <Animated.View 
            style={[styles.header, { opacity: fadeAnim }]}
          >
            <Image 
              source={appIcon}
              style={styles.logo} 
              onError={(e) => console.log("Erro ao carregar imagem:", e.nativeEvent.error)}
            />
            <Text style={styles.appName}>DoseCerta</Text>
            <Text style={styles.slogan}>Sua saúde em boas mãos</Text>
          </Animated.View>

          {/* Seção: Objetivo */}
          <Animated.View 
            style={[
              styles.secao, 
              { 
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [30, 0]
                  })
                }]
              }
            ]}
          >
            <View style={styles.sectionHeader}>
              <Icon name="target" size={24} color="#FFC107" style={styles.sectionIcon} />
              <Text style={styles.subtitulo}>Objetivo do Aplicativo</Text>
            </View>
            <Text style={styles.texto}>
              O DoseCerta foi desenvolvido para ajudar usuários a gerenciar 
              medicamentos de forma eficiente, com alertas de horário, controle 
              de estoque e histórico de tratamentos.
            </Text>
          </Animated.View>
          
          {/* Seção: Funcionalidades */}
          <Animated.View 
            style={[
              styles.secao, 
              styles.secaoComMargem, // Novo estilo
              { 
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [40, 0]
                  })
                }],
              }
            ]}
          >
            <View style={styles.sectionHeader}>
              <Icon name="feature-search-outline" size={24} color="#FFC107" style={styles.sectionIcon} />
              <Text style={styles.subtitulo}>Funcionalidades Principais</Text>
            </View>
            <View style={styles.featureItem}>
              <Icon name="check-circle" size={18} color="#4CAF50" />
              <Text style={styles.featureText}>Cadastro de medicamentos com lembretes inteligentes</Text>
            </View>
            <View style={styles.featureItem}>
              <Icon name="check-circle" size={18} color="#4CAF50" />
              <Text style={styles.featureText}>Alertas de horário e estoque baixo</Text>
            </View>
            <View style={styles.featureItem}>
              <Icon name="check-circle" size={18} color="#4CAF50" />
              <Text style={styles.featureText}>Histórico completo de medicamentos</Text>
            </View>
            <View style={styles.featureItem}>
              <Icon name="check-circle" size={18} color="#4CAF50" />
              <Text style={styles.featureText}>Busca avançada por nome ou finalidade</Text>
            </View>
          </Animated.View>
          
          {/* Seção: Segurança */}
          <Animated.View 
            style={[
              styles.secao, 
              styles.secaoComMargem, // Novo estilo
              { 
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0]
                  })
                }],
              }
            ]}
          >
            <View style={styles.sectionHeader}>
              <Icon name="shield-lock-outline" size={24} color="#FFC107" style={styles.sectionIcon} />
              <Text style={styles.subtitulo}>Compromisso com a Segurança</Text>
            </View>
            <Text style={styles.texto}>
              Seguimos rigorosamente a LGPD (Lei Geral de Proteção de Dados) 
              para garantir a segurança das suas informações:
            </Text>
            <TouchableOpacity 
              onPress={() => navigation.navigate('LGPD')} 
              style={styles.linkContainer}
            >
              <Icon name="file-document-outline" size={20} color="#4FC3F7" />
              <Text style={styles.link}>Saiba mais sobre a LGPD no DoseCerta</Text>
            </TouchableOpacity>
          </Animated.View>
          
          {/* Seção: Termos de Uso */}
          <Animated.View 
            style={[
              styles.secao, 
              styles.secaoComMargem, // Novo estilo
              { 
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [60, 0]
                  })
                }],
              }
            ]}
          >
            <View style={styles.sectionHeader}>
              <Icon name="file-document-outline" size={24} color="#FFC107" style={styles.sectionIcon} />
              <Text style={styles.subtitulo}>Termos de Uso</Text>
            </View>
            <Text style={styles.texto}>
              O uso do aplicativo implica na aceitação dos nossos termos:
            </Text>
            <TouchableOpacity 
              onPress={() => navigation.navigate('TermosDeUso')} 
              style={styles.linkContainer}
            >
              <Icon name="file-document-outline" size={20} color="#4FC3F7" />
              <Text style={styles.link}>Ler termos completos de uso</Text>
            </TouchableOpacity>
            <View style={styles.warningBox}>
              <Icon name="alert-circle-outline" size={24} color="#FF8A65" />
              <Text style={styles.warningText}>
                Atenção: O aplicativo não substitui orientação médica. 
                Consulte sempre um profissional de saúde.
              </Text>
            </View>
          </Animated.View>
          
          {/* Seção: Contato */}
          <Animated.View 
            style={[
              styles.secao, 
              styles.secaoComMargem, // Novo estilo
              { 
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [70, 0]
                  })
                }],
              }
            ]}
          >
            <View style={styles.sectionHeader}>
              <Icon name="email-outline" size={24} color="#FFC107" style={styles.sectionIcon} />
              <Text style={styles.subtitulo}>Contato & Suporte</Text>
            </View>
            <Text style={styles.texto}>
              Precisa de ajuda ou tem alguma sugestão? Entre em contato:
            </Text>
            <TouchableOpacity 
              onPress={() => openExternalLink('mailto:equipe.dosecerta.app@gmail.com')} 
              style={styles.linkContainer}
            >
              <Icon name="email" size={20} color="#4FC3F7" />
              <Text style={styles.link}>equipe.dosecerta.app@gmail.com</Text>
            </TouchableOpacity>
          </Animated.View>
          
          {/* Seção: Avaliar App */}
          <Animated.View 
            style={[
              styles.secao, 
              styles.secaoComMargem, // Novo estilo
              { 
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [80, 0]
                  })
                }],
              }
            ]}
          >
            <View style={styles.sectionHeader}>
              <Icon name="star-outline" size={24} color="#FFC107" style={styles.sectionIcon} />
              <Text style={styles.subtitulo}>Avalie o Aplicativo</Text>
            </View>
            <Text style={styles.texto}>
              Gostou do DoseCerta? Ajude-nos melhorando sua classificação!
            </Text>
            <TouchableOpacity 
              onPress={() => openExternalLink('https://play.google.com/store/apps/details?id=com.dosecerta')} 
              style={styles.rateButton}
            >
              <Icon name="google-play" size={20} color="white" />
              <Text style={styles.rateButtonText}>Avaliar na Play Store</Text>
            </TouchableOpacity>
          </Animated.View>
          
          {/* Informações técnicas */}
          <Animated.View 
            style={[
              styles.techInfo,
              styles.techInfoComMargem, // Novo estilo
              { 
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [90, 0]
                  })
                }],
              }
            ]}
          >
            <Text style={styles.techText}>Versão do App: {version}</Text>
            <Text style={styles.copyright}>© 2025 DoseCerta - Todos os direitos reservados</Text>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1, // Estilo para substituir o inline style
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 10,
    resizeMode: 'contain',
    marginBottom: 5,
  },
  appName: {
    fontSize: 24,
    fontWeight: '600',
    color: '#FFC107',
    textAlign: 'center',
  },
  slogan: {
    fontSize: 16,
    color: '#B3E5FC',
    fontStyle: 'italic',
  },
  secao: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
  },
  secaoComMargem: {
    marginTop: 15, // Estilo para substituir o inline style
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionIcon: {
    marginRight: 12,
  },
  subtitulo: {
    fontSize: 19,
    fontWeight: '600',
    color: '#FFC107',
  },
  texto: {
    fontSize: 16,
    color: 'white',
    lineHeight: 24,
    marginBottom: 10,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 15,
    color: 'white',
    marginLeft: 10,
    flex: 1,
  },
  linkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 5,
  },
  link: {
    fontSize: 16,
    color: '#4FC3F7',
    textDecorationLine: 'underline',
    marginLeft: 10,
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 138, 101, 0.15)',
    borderRadius: 10,
    padding: 15,
    marginTop: 20,
    borderLeftWidth: 3,
    borderLeftColor: '#FF8A65',
    alignItems: 'flex-start',
  },
  warningText: {
    fontSize: 14,
    color: '#FF8A65',
    marginLeft: 10,
    flex: 1,
    fontStyle: 'italic',
  },
  rateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0d6ba3',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    marginTop: 15,
    borderWidth: 1,
    borderColor: '#4FC3F7',
  },
  rateButtonText: {
    color: 'white',
    fontWeight: '600',
    marginLeft: 10,
  },
  techInfo: {
    marginTop: 10,
    padding: 15,
    borderRadius: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  techInfoComMargem: {
    marginTop: 20, // Estilo para substituir o inline style
  },
  techText: {
    fontSize: 13,
    color: '#B3E5FC',
    marginBottom: 5,
    textAlign: 'center',
  },
  copyright: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    marginTop: 15,
    fontStyle: 'italic',
  },
});

export default SobreScreen;
