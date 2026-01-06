import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';

export default function App() {
  const [texto, setTexto] = useState('');
  const [notas, setNotas] = useState<string[]>([]);

  function adicionarNota() {
    if (texto.trim() === '') return;

    setNotas([...notas, texto]);
    setTexto('');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📝 Bloco de Notas</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite sua nota..."
        value={texto}
        onChangeText={setTexto}
      />

      <TouchableOpacity style={styles.botao} onPress={adicionarNota}>
        <Text style={styles.textoBotao}>ADICIONAR NOTA</Text>
      </TouchableOpacity>

      <FlatList
        data={notas}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.nota}>
            <Text style={styles.textoNota}>{item}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 10,
  },
  botao: {
    backgroundColor: '#2979FF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  textoBotao: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  nota: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  textoNota: {
    fontSize: 16,
  },
});
