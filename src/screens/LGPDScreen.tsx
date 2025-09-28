import React from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  Linking, 
  TouchableOpacity,
  SafeAreaView
} from 'react-native';

const LGPDScreen = () => {
  const openExternalLink = async (url: string) => {
    try {
      await Linking.openURL(url);
    } catch (error) {
      console.error("Erro ao abrir link:", error);
    }
  };

  return (
    <SafeAreaView style={styles.safeAreaContainer}>
      <View style={styles.container}>
        <ScrollView 
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Cabeçalho */}
          <View style={styles.header}>
            <Text style={styles.headerIcon}>🔒</Text>
            <Text style={styles.titulo}>Lei Geral de Proteção de Dados (LGPD)</Text>
          </View>
          
          {/* Seção: O que é a LGPD? */}
          <View style={styles.secao}>
            <Text style={styles.subtitulo}>O que é a LGPD?</Text>
            <Text style={styles.texto}>
              A Lei Geral de Proteção de Dados (LGPD), Lei nº 13.709/2018, é a legislação brasileira que regula as atividades de tratamento de dados pessoais. Ela tem como objetivo proteger os direitos fundamentais de liberdade e de privacidade e o livre desenvolvimento da personalidade da pessoa natural.
            </Text>
          </View>
          
          {/* Seção: Como aplicamos a LGPD? */}
          <View style={styles.secao}>
            <Text style={styles.subtitulo}>Como aplicamos a LGPD no DoseCerta?</Text>
            <View style={styles.listaItem}>
              <Text style={styles.icone}>✅</Text>
              <Text style={styles.texto}>Coletamos apenas dados necessários para as funcionalidades do aplicativo</Text>
            </View>
            <View style={styles.listaItem}>
              <Text style={styles.icone}>✅</Text>
              <Text style={styles.texto}>Não compartilhamos seus dados pessoais com terceiros sem sua autorização explícita</Text>
            </View>
            <View style={styles.listaItem}>
              <Text style={styles.icone}>✅</Text>
              <Text style={styles.texto}>Mantemos medidas de segurança técnicas e organizacionais para proteger seus dados</Text>
            </View>
            <View style={styles.listaItem}>
              <Text style={styles.icone}>✅</Text>
              <Text style={styles.texto}>Você pode acessar, corrigir ou excluir seus dados a qualquer momento</Text>
            </View>
            <View style={styles.listaItem}>
              <Text style={styles.icone}>✅</Text>
              <Text style={styles.texto}>Temos um encarregado de proteção de dados (DPO) para garantir o cumprimento da LGPD</Text>
            </View>
          </View>
          
          {/* Seção: Seus Direitos */}
          <View style={styles.secao}>
            <Text style={styles.subtitulo}>Seus Direitos</Text>
            <View style={styles.listaItem}>
              <Text style={styles.icone}>👉</Text>
              <Text style={styles.texto}>Acessar seus dados pessoais</Text>
            </View>
            <View style={styles.listaItem}>
              <Text style={styles.icone}>👉</Text>
              <Text style={styles.texto}>Corrigir dados incompletos, inexatos ou desatualizados</Text>
            </View>
            <View style={styles.listaItem}>
              <Text style={styles.icone}>👉</Text>
              <Text style={styles.texto}>Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários</Text>
            </View>
            <View style={styles.listaItem}>
              <Text style={styles.icone}>👉</Text>
              <Text style={styles.texto}>Revogar o consentimento a qualquer momento</Text>
            </View>
          </View>
          
          {/* Seção: Contato do Encarregado de Dados */}
          <View style={styles.secao}>
            <Text style={styles.subtitulo}>Contato do Encarregado de Dados</Text>
            <Text style={styles.texto}>
              Para mais informações ou para exercer seus direitos, entre em contato com nosso Encarregado de Proteção de Dados (DPO):
            </Text>
            <View style={styles.contatoItem}>
              <Text style={styles.icone}>📧</Text>
              <Text style={styles.textoContato}>equipe.dosecerta.app@gmail.com</Text>
            </View>
            <View style={styles.contatoItem}>
              <Text style={styles.icone}>📞</Text>
              <Text style={styles.textoContato}>Em breve!</Text>
            </View>
          </View>
          
          {/* Seção: Mais Informações */}
          <View style={styles.secao}>
            <Text style={styles.subtitulo}>Mais Informações</Text>
            <Text style={styles.texto}>
              Para mais detalhes sobre a lei, visite o site oficial da Autoridade Nacional de Proteção de Dados (ANPD):
            </Text>
            <TouchableOpacity 
              onPress={() => openExternalLink('https://www.gov.br/anpd/pt-br')}
            >
              <View style={styles.linkContainer}>
                <Text style={styles.icone}>🔗</Text>
                <Text style={styles.link}>www.gov.br/anpd</Text>
              </View>
            </TouchableOpacity>
          </View>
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
    backgroundColor: '#003366',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 25,
  },
  headerIcon: {
    fontSize: 32,
    color: '#FFC107',
    marginBottom: 10,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },
  secao: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
  },
  subtitulo: {
    fontSize: 19,
    fontWeight: '600',
    color: '#FFC107',
    marginBottom: 15,
  },
  texto: {
    fontSize: 16,
    color: 'white',
    lineHeight: 24,
    marginBottom: 5,
  },
  textoContato: {
    fontSize: 16,
    color: 'white',
    lineHeight: 24,
    marginLeft: 10,
  },
  listaItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  contatoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  icone: {
    marginRight: 10,
    fontSize: 16,
    marginTop: 3,
  },
  linkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    padding: 10,
    backgroundColor: 'rgba(79, 195, 247, 0.1)',
    borderRadius: 8,
  },
  link: {
    fontSize: 16,
    color: '#4FC3F7',
    textDecorationLine: 'underline',
  },
});

export default LGPDScreen;
