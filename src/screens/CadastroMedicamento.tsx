import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform, Modal, Keyboard } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { insertMedicamento, Medicamento } from '../database/database';

type ErrorState = {
  nomePaciente: boolean;
  nome: boolean;
  dosagem: boolean;
  tipo: boolean;
  intervalo_horas: boolean;
  duracaoTratamento: boolean;
  horario_inicial: boolean;
  dataInicio: boolean;
};

const CadastroMedicamento = () => {
  const navigation = useNavigation();
  const scrollViewRef = useRef<ScrollView>(null);
  
  const nomePacienteRef = useRef<TextInput>(null);
  const nomeRef = useRef<TextInput>(null);
  const dosagemRef = useRef<TextInput>(null);
  const duracaoRef = useRef<TextInput>(null);
  const notasRef = useRef<TextInput>(null);
  
  const [nomePaciente, setNomePaciente] = useState('');
  const [nome, setNome] = useState('');
  const [dosagem, setDosagem] = useState('');
  const [tipo, setTipo] = useState('');
  const [unidade, setUnidade] = useState('');
  const [intervalo_horas, setIntervaloHoras] = useState<number | null>(null);
  const [duracaoTratamento, setDuracaoTratamento] = useState('');
  const [horario_inicial, setHorarioInicial] = useState('');
  const [dataInicio, setDataInicio] = useState('');
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [notas, setNotas] = useState('');
  
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [afterModalAction, setAfterModalAction] = useState<string | null>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const [errors, setErrors] = useState<ErrorState>({
    nomePaciente: false,
    nome: false,
    dosagem: false,
    tipo: false,
    intervalo_horas: false,
    duracaoTratamento: false,
    horario_inicial: false,
    dataInicio: false,
  });

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      (e) => {
        setKeyboardHeight(e.endCoordinates.height);
      }
    );
    
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardHeight(0);
      }
    );

    return () => {
      keyboardDidShowListener?.remove();
      keyboardDidHideListener?.remove();
    };
  }, []);

  const showAlert = (message: string) => {
    setModalMessage(message);
    setModalVisible(true);
  };

  const capitalizarPalavras = (texto: string) => {
    return texto
      .toLowerCase()
      .split(' ')
      .map(palavra => palavra.charAt(0).toUpperCase() + palavra.slice(1))
      .join(' ');
  };

  const tiposMedicamento = [
    'Comprimido', 'Cápsula', 'Líquido', 'Pomada', 'Injeção', 'Spray', 'Gotas', 'Supositório'
  ];

  const frequencias = [
    { label: 'Diária', value: 24 }, { label: 'A cada 2 horas', value: 2 }, 
    { label: 'A cada 4 horas', value: 4 }, { label: 'A cada 6 horas', value: 6 }, 
    { label: 'A cada 8 horas', value: 8 }, { label: 'A cada 12 horas', value: 12 }, 
    { label: 'Semanal', value: 168 }, { label: 'A cada 2 dias', value: 48 }, 
    { label: 'A cada 3 dias', value: 72 },
  ];

  const unidadesPorTipo: Record<string, string> = {
    comprimido: 'un', cápsula: 'un', líquido: 'ml', pomada: 'g', injeção: 'ml', 
    spray: 'jato', gotas: 'gotas', supositório: 'un',
  };

  const limparFormulario = () => {
    setNomePaciente(''); setNome(''); setDosagem(''); setTipo(''); setIntervaloHoras(null); 
    setDuracaoTratamento(''); setHorarioInicial(''); setDataInicio(''); setNotas('');
    setErrors({
      nomePaciente: false, nome: false, dosagem: false, tipo: false, intervalo_horas: false,
      duracaoTratamento: false, horario_inicial: false, dataInicio: false,
    });
  };

  const validarESalvar = () => {
    let hasError = false;
    const newErrors = {...errors};

    const camposObrigatorios = [
      {campo: 'nomePaciente', valor: nomePaciente}, {campo: 'nome', valor: nome},
      {campo: 'dosagem', valor: dosagem}, {campo: 'tipo', valor: tipo},
      {campo: 'intervalo_horas', valor: intervalo_horas}, {campo: 'duracaoTratamento', valor: duracaoTratamento},
      {campo: 'horario_inicial', valor: horario_inicial}, {campo: 'dataInicio', valor: dataInicio},
    ];

    camposObrigatorios.forEach(({campo, valor}) => {
      const isEmpty = valor === '' || valor === null;
      newErrors[campo as keyof ErrorState] = isEmpty;
      if (isEmpty) hasError = true;
    });

    if (dosagem && isNaN(parseFloat(dosagem))) { newErrors.dosagem = true; hasError = true; }
    if (duracaoTratamento && isNaN(parseInt(duracaoTratamento, 10))) { newErrors.duracaoTratamento = true; hasError = true; }
    if (dataInicio && !/^\d{2}\/\d{2}\/\d{4}$/.test(dataInicio)) { newErrors.dataInicio = true; hasError = true; }
    if (horario_inicial && !/^\d{2}:\d{2}$/.test(horario_inicial)) { newErrors.horario_inicial = true; hasError = true; }

    setErrors(newErrors);

    if (hasError) {
      showAlert('Verifique os campos destacados em vermelho');
      return false;
    }

    try {
      const duracao_dias = parseInt(duracaoTratamento, 10);
      const dosesTotais = Math.ceil((duracao_dias * 24) / intervalo_horas!);

      const medicamento: Omit<Medicamento, 'id'> = {
        nomePaciente, nome, dosagem, tipo, unidade, duracaoTratamento: duracao_dias,
        horario_inicial, dataInicio, intervalo_horas: intervalo_horas!, notas: notas || '',
        dosesTotais, ativo: true
      };

      insertMedicamento(medicamento);
      return true;
    } catch (error) {
      console.error('Erro ao salvar medicamento:', error);
      showAlert('Erro ao salvar medicamento. Tente novamente.');
      return false; 
    }
  };

  const handleSalvar = () => {
    if (validarESalvar()) {
      setModalMessage('Medicamento cadastrado com sucesso!');
      setModalVisible(true);
      setAfterModalAction('goBack');
    }
  };

  const handleAdicionarOutro = () => {
    if (validarESalvar()) {
      setModalMessage('Medicamento cadastrado! Adicione o próximo');
      setModalVisible(true);
      setAfterModalAction('addAnother');
    }
  };

  const showTimepicker = () => setShowTimePicker(true);
  const showDatepicker = () => setShowDatePicker(true);

  const onChangeTime = (_event: any, selectedDate?: Date) => {
    setShowTimePicker(false);
    if (selectedDate) {
      const horas = selectedDate.getHours().toString().padStart(2, '0');
      const minutos = selectedDate.getMinutes().toString().padStart(2, '0');
      setHorarioInicial(`${horas}:${minutos}`);
      setErrors({...errors, horario_inicial: false});
    }
  };

  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const dia = selectedDate.getDate().toString().padStart(2, '0');
      const mes = (selectedDate.getMonth() + 1).toString().padStart(2, '0');
      const ano = selectedDate.getFullYear();
      setDataInicio(`${dia}/${mes}/${ano}`);
      setErrors({...errors, dataInicio: false});
    }
  };

  const handleModalOK = () => {
    setModalVisible(false);
    if (afterModalAction === 'goBack') {
      limparFormulario();
      navigation.goBack();
    } else if (afterModalAction === 'addAnother') {
      limparFormulario();
      scrollViewRef.current?.scrollTo({ y: 0, animated: true });
    }
    setAfterModalAction(null);
  };

  const getDateFromTimeString = (): Date => {
    if (horario_inicial) {
      const [hours, minutes] = horario_inicial.split(':').map(Number);
      const date = new Date();
      date.setHours(hours);
      date.setMinutes(minutes);
      return date;
    } else {
      return new Date();
    }
  };

  const getDateFromDateString = (): Date => {
    if (dataInicio) {
      const [day, month, year] = dataInicio.split('/').map(Number);
      return new Date(year, month - 1, day);
    } else {
      return new Date();
    }
  };

  const floatingButtonStyle = {
    bottom: keyboardHeight > 0 ? keyboardHeight + 20 : 60
  };

  return (
    <View style={styles.safeArea}>
      <LinearGradient
        colors={['#054F77', '#0A7AB8']}
        style={styles.container}
      >
        <KeyboardAvoidingView
          style={styles.keyboardAvoidingView}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
        >
          <ScrollView 
            ref={scrollViewRef}
            contentContainerStyle={styles.scrollContainer}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.subtitle}>Adicione medicamentos com horários e dosagens para o tratamento</Text>
            
            <LinearGradient
              colors={['rgba(255, 255, 255, 0.2)', 'rgba(255, 255, 255, 0.1)']}
              style={styles.formContainer}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.label}>Nome do Paciente *</Text>
              <View style={[
                styles.inputContainer, 
                errors.nomePaciente && styles.errorField
              ]}>
                <MaterialIcons name="person" size={24} color="#054F77" style={styles.inputIcon} />
                <TextInput
                  ref={nomePacienteRef}
                  style={styles.input}
                  value={nomePaciente}
                  onChangeText={(text) => {
                      setNomePaciente(capitalizarPalavras(text));
                      setErrors({...errors, nomePaciente: false});
                  }}
                  placeholder="Ex: João Silva"
                  placeholderTextColor="#aaa"
                  autoCapitalize="words"
                  returnKeyType="next"
                  onSubmitEditing={() => nomeRef.current?.focus()}
                />
              </View>

              <Text style={styles.label}>Nome do Medicamento *</Text>
              <View style={[
                styles.inputContainer, 
                errors.nome && styles.errorField
              ]}>
                <MaterialIcons name="medication" size={24} color="#054F77" style={styles.inputIcon} />
                <TextInput
                  ref={nomeRef}
                  style={styles.input}
                  value={nome}
                  onChangeText={(text) => {
                      setNome(capitalizarPalavras(text));
                      setErrors({...errors, nome: false});
                  }}
                  placeholder="Ex: Paracetamol"
                  placeholderTextColor="#aaa"
                  autoCapitalize="words"
                  returnKeyType="next"
                  onSubmitEditing={() => dosagemRef.current?.focus()}
                />
              </View>
              
              <Text style={styles.label}>Quantidade *</Text>
              <View style={[
                styles.inputContainer, 
                errors.dosagem && styles.errorField
              ]}>
                <MaterialIcons name="science" size={24} color="#054F77" style={styles.inputIcon} />
                <TextInput
                  ref={dosagemRef}
                  style={styles.input}
                  value={dosagem}
                  onChangeText={(text) => {
                      setDosagem(text);
                      setErrors({...errors, dosagem: false});
                  }}
                  placeholder="Ex: 1"
                  placeholderTextColor="#aaa"
                  keyboardType="decimal-pad"
                  returnKeyType="next"
                  onSubmitEditing={() => Keyboard.dismiss()}
                />
              </View>

              <Text style={styles.label}>Tipo *</Text>
              <View style={[ styles.pickerContainer, errors.tipo && styles.errorField ]}>
                <MaterialIcons name="category" size={24} color="#054F77" style={styles.pickerIcon} />
                  <Picker
                    selectedValue={tipo}
                    style={styles.picker}
                    onValueChange={(itemValue) => {
                      setTipo(itemValue);
                      setUnidade(unidadesPorTipo[itemValue] || '');
                      setErrors({...errors, tipo: false});
                    }}
                    dropdownIconColor="#054F77"
                  >
                    <Picker.Item label="Selecione o tipo" value="" />
                    {tiposMedicamento.map((tipoItem, index) => (
                      <Picker.Item key={index} label={tipoItem} value={tipoItem.toLowerCase()} />
                    ))}
                  </Picker>
              </View>
              
              <Text style={styles.label}>Frequência *</Text>
              <View style={[ styles.pickerContainer, errors.intervalo_horas && styles.errorField ]}>
                <MaterialIcons name="update" size={24} color="#054F77" style={styles.pickerIcon} />
                <Picker
                  selectedValue={intervalo_horas}
                  style={styles.picker}
                  onValueChange={(itemValue) => {
                      setIntervaloHoras(itemValue);
                      setErrors({...errors, intervalo_horas: false});
                  }}
                  dropdownIconColor="#054F77"
                >
                  <Picker.Item label="Selecione a frequência" value={null} />
                  {frequencias.map((freq, index) => (
                    <Picker.Item key={index} label={freq.label} value={freq.value} />
                  ))}
                </Picker>
              </View>

              <Text style={styles.label}>Início do Tratamento *</Text>
              <TouchableOpacity 
                style={[ styles.timePickerButton, errors.dataInicio && styles.errorField ]} 
                onPress={showDatepicker}
              >
                <Ionicons name="calendar-outline" size={24} color="#054F77" />
                <Text style={dataInicio ? styles.timePickerText : [styles.timePickerText, styles.placeholderText]}>
                  {dataInicio || 'Selecione a data'}
                </Text>
              </TouchableOpacity>
              {showDatePicker && (
                <DateTimePicker
                  value={getDateFromDateString()}
                  mode="date"
                  display="default"
                  onChange={onChangeDate}
                />
              )}

              <Text style={styles.label}>Primeira Dose *</Text>
              <TouchableOpacity 
                style={[ styles.timePickerButton, errors.horario_inicial && styles.errorField ]} 
                onPress={showTimepicker}
              >
                <Ionicons name="time-outline" size={24} color="#054F77" />
                <Text style={horario_inicial ? styles.timePickerText : [styles.timePickerText, styles.placeholderText]}>
                  {horario_inicial || 'Selecione o horário'}
                </Text>
              </TouchableOpacity>
              {showTimePicker && (
                <DateTimePicker
                  value={getDateFromTimeString()}
                  mode="time"
                  is24Hour={true}
                  display="default"
                  onChange={onChangeTime}
                />
              )}

              <Text style={styles.label}>Duração do Tratamento (dias) *</Text>
              <View style={[ styles.inputContainer, errors.duracaoTratamento && styles.errorField ]}>
                <MaterialIcons name="calendar-today" size={24} color="#054F77" style={styles.inputIcon} />
                <TextInput
                  ref={duracaoRef}
                  style={styles.input}
                  value={duracaoTratamento}
                  onChangeText={(text) => {
                      setDuracaoTratamento(text);
                      setErrors({...errors, duracaoTratamento: false});
                  }}
                  placeholder="Ex: 30"
                  placeholderTextColor="#aaa"
                  keyboardType="number-pad"
                  returnKeyType="next"
                  onSubmitEditing={() => notasRef.current?.focus()}
                />
              </View>

              <Text style={styles.label}>Notas Adicionais</Text>
              <View style={[styles.inputContainer, styles.multilineContainer]}>
                <MaterialIcons name="notes" size={24} color="#054F77" style={styles.inputIcon} />
                <TextInput
                  ref={notasRef}
                  style={[styles.input, styles.multilineInput]}
                  value={notas}
                  onChangeText={(text) => setNotas(text)}
                  placeholder="Observações importantes sobre o medicamento"
                  placeholderTextColor="#aaa"
                  multiline
                  numberOfLines={4}
                  returnKeyType="done"
                  blurOnSubmit={true}
                />
              </View>
            </LinearGradient>

            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.saveButton]} 
                onPress={handleSalvar}
              >
                <Text style={styles.actionButtonText}>Salvar Medicamento</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
          
        <TouchableOpacity 
          style={[styles.floatingButton, floatingButtonStyle]}
          onPress={handleAdicionarOutro}
        >
          <LinearGradient
            colors={['#4CAF50', '#2E7D32']}
            style={styles.floatingButtonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.plusIcon}>+</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <LinearGradient
                colors={['#0A7AB8', '#054F77']}
                style={styles.modalContent}
              >
                <Text style={styles.modalText}>{modalMessage}</Text>
                <TouchableOpacity
                  style={styles.modalButton}
                  onPress={handleModalOK}
                >
                  <Text style={styles.modalButtonText}>OK</Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </View>
        </Modal>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContainer: {
    padding: 16,
    paddingTop: 10,
    paddingBottom: 120,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 0,
    paddingHorizontal: 20,
  },
  formContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  label: {
    fontSize: 16,
    color: 'white',
    marginTop: 10,
    marginBottom: 8,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 15,
    paddingHorizontal: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
    color: '#333',
    height: 55,
  },
  placeholderText: {
    color: '#aaa',
    fontStyle: 'italic',
  },
  multilineContainer: {
    alignItems: 'flex-start',
    minHeight: 120,
  },
  multilineInput: {
    minHeight: 100,
    textAlignVertical: 'top',
    height: 'auto',
  },
  pickerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 15,
    paddingHorizontal: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    height: 60,
  },
  pickerIcon: {
    marginRight: 10,
  },
  picker: {
    flex: 1,
    color: '#333',
    fontSize: 16,
  },
  timePickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    height: 55,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  timePickerText: {
    fontSize: 16,
    marginLeft: 10,
    color: '#333',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  actionButton: {
    borderRadius: 50,
    padding: 18,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    width: '100%',
  },
  saveButton: {
    backgroundColor: '#FF9E44',
  },
  actionButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  floatingButton: {
    position: 'absolute',
    right: 20,
    borderRadius: 30,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  floatingButtonGradient: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusIcon: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: -2,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: '80%',
    borderRadius: 20,
    overflow: 'hidden',
  },
  modalContent: {
    padding: 25,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '600',
  },
  modalButton: {
    backgroundColor: '#FF9E44',
    borderRadius: 50,
    paddingVertical: 12,
    paddingHorizontal: 35,
    elevation: 3,
  },
  modalButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
  errorField: {
    borderWidth: 1,
    borderColor: '#FF5252',
  },
});

export default CadastroMedicamento;