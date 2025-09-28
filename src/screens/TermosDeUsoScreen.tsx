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
  Easing,
  SafeAreaView,
} from 'react-native';

const TermosDeUsoScreen = () => {
  const [version, setVersion] = useState<string>('');
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    // A versão do app foi hardcoded, pois a biblioteca VersionNumber foi removida.
    setVersion('1.0.0 (build 1)');

    // Animação de entrada
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
      easing: Easing.ease,
    }).start();
  }, [fadeAnim]);

  const openExternalLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.error('Erro ao abrir link:', error);
      // Em uma aplicação real, você poderia mostrar um modal de erro aqui.
    }
  };

  // Como o useNavigation foi removido, esta é uma função de placeholder
  const handleNavigation = (screenName: string) => {
    console.log(`Tentativa de navegar para a tela: ${screenName}`);
    // Em uma aplicação real, aqui você usaria o sistema de navegação
    // nativo do seu aplicativo ou uma biblioteca como react-navigation.
  };

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Cabeçalho com logo e animação */}
          <Animated.View
            style={[styles.header, { opacity: fadeAnim }]}
          >
            <Image
              source={require('../../assets/images/icon.png')}
              style={styles.logo}
            />
            <Text style={styles.appName}>DoseCerta</Text>
            <Text style={styles.slogan}>Sua saúde em boas mãos</Text>
          </Animated.View>

          {/* Seção: Objetivo */}
          <Animated.View
            style={[
              styles.secao,
              styles.sectionTopMargin,
              {
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0],
                  })
                }],
              }
            ]}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>🎯</Text>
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
              styles.sectionTopMargin,
              {
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0],
                  })
                }],
              }
            ]}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>✨</Text>
              <Text style={styles.subtitulo}>Funcionalidades Principais</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>✅</Text>
              <Text style={styles.featureText}>Cadastro de medicamentos com lembretes inteligentes</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>✅</Text>
              <Text style={styles.featureText}>Alertas de horário e estoque baixo</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>✅</Text>
              <Text style={styles.featureText}>Histórico completo de medicamentos</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>✅</Text>
              <Text style={styles.featureText}>Busca avançada por nome ou finalidade</Text>
            </View>
          </Animated.View>

          {/* Seção: Segurança */}
          <Animated.View
            style={[
              styles.secao,
              styles.sectionTopMargin,
              {
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0],
                  })
                }],
              }
            ]}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>🔒</Text>
              <Text style={styles.subtitulo}>Compromisso com a Segurança</Text>
            </View>
            <Text style={styles.texto}>
              Seguimos rigorosamente a LGPD (Lei Geral de Proteção de Dados)
              para garantir a segurança das suas informações:
            </Text>
            <TouchableOpacity
              onPress={() => handleNavigation('LGPD')}
              style={styles.linkContainer}
            >
              <Text style={styles.linkIcon}>📄</Text>
              <Text style={styles.link}>Saiba mais sobre a LGPD no DoseCerta</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Seção: Termos de Uso */}
          <Animated.View
            style={[
              styles.secao,
              styles.sectionTopMargin,
              {
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0],
                  })
                }],
              }
            ]}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>📄</Text>
              <Text style={styles.subtitulo}>Termos de Uso</Text>
            </View>
            <Text style={styles.texto}>
              O uso do aplicativo implica na aceitação dos nossos termos:
            </Text>
            <TouchableOpacity
              onPress={() => handleNavigation('TermosDeUso')}
              style={styles.linkContainer}
            >
              <Text style={styles.linkIcon}>📄</Text>
              <Text style={styles.link}>Ler termos completos de uso</Text>
            </TouchableOpacity>
            <View style={styles.warningBox}>
              <Text style={styles.warningIcon}>⚠️</Text>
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
              styles.sectionTopMargin,
              {
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0],
                  })
                }],
              }
            ]}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>📧</Text>
              <Text style={styles.subtitulo}>Contato & Suporte</Text>
            </View>
            <Text style={styles.texto}>
              Precisa de ajuda ou tem alguma sugestão? Entre em contato:
            </Text>
            <TouchableOpacity
              onPress={() => openExternalLink('mailto:equipe.dosecerta.app@gmail.com')}
              style={styles.linkContainer}
            >
              <Text style={styles.linkIcon}>📧</Text>
              <Text style={styles.link}>equipe.dosecerta.app@gmail.com</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Seção: Avaliar App */}
          <Animated.View
            style={[
              styles.secao,
              styles.sectionTopMargin,
              {
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0],
                  })
                }],
              }
            ]}
          >
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>⭐</Text>
              <Text style={styles.subtitulo}>Avalie o Aplicativo</Text>
            </View>
            <Text style={styles.texto}>
              Gostou do DoseCerta? Ajude-nos melhorando sua classificação!
            </Text>
            <TouchableOpacity
              onPress={() => openExternalLink('https://play.google.com/store/apps/details?id=com.dosecerta')}
              style={styles.rateButton}
            >
              <Text style={styles.rateButtonIcon}>▶️</Text>
              <Text style={styles.rateButtonText}>Avaliar na Play Store</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Informações técnicas */}
          <Animated.View
            style={[
              styles.techInfoSection,
              {
                opacity: fadeAnim,
                transform: [{
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [50, 0],
                  })
                }],
              }
            ]}
          >
            <Text style={styles.techText}>Versão do App: {version}</Text>
            <Text style={styles.copyright}>© 2025 DoseCerta - Todos os direitos reservados</Text>
          </Animated.View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeAreaContainer: {
    flex: 1,
    backgroundColor: '#003366',
  },
  container: {
    flex: 1,
    backgroundColor: '#003366', // Cor de fundo sólida em vez de gradiente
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
    resizeMode: 'contain',
    marginBottom: 5,
  },
  appName: {
    fontSize: 28,
    fontWeight: '700',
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
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionIcon: {
    marginRight: 12,
    fontSize: 24, // Tamanho do emoji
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
  featureIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  featureText: {
    fontSize: 15,
    color: 'white',
    flex: 1,
  },
  linkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 5,
  },
  linkIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  link: {
    fontSize: 16,
    color: '#4FC3F7',
    textDecorationLine: 'underline',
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
  warningIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  warningText: {
    fontSize: 14,
    color: '#FF8A65',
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
  rateButtonIcon: {
    fontSize: 20,
    marginRight: 10,
    color: 'white',
  },
  rateButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  techInfoSection: {
    marginTop: 20,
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
  sectionTopMargin: {
    marginTop: 15,
  }
});

export default TermosDeUsoScreen;
