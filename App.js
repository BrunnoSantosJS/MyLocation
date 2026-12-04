import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  FlatList
} from 'react-native';

import * as Location from 'expo-location';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

// TELA 1 - Menu inicial
function Inicio({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>MyLocation</Text>

      <Text style={styles.descricao}>
        Registre os lugares que você visita.
      </Text>

      <Button
        title="Minha localização"
        onPress={() => navigation.navigate('Localização')}
      />

      <Button
        title="Meu histórico"
        onPress={() => navigation.navigate('Histórico')}
      />
    </View>
  );
}

// TELA 2 - Captura da localização
function Localizacao({ navigation, salvar }) {
  const [localizacao, setLocalizacao] = useState(null);
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [carregando, setCarregando] = useState(false);

  // Solicita permissão e captura as coordenadas
  async function buscarLocalizacao() {
    setCarregando(true);
    setLocalizacao(null);
    setMensagem('Buscando localização...');

    try {
      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setMensagem('Permissão de localização negada.');
        return;
      }

      const posicao =
        await Location.getCurrentPositionAsync({});

      setLocalizacao(posicao.coords);
      setMensagem('Localização encontrada!');
    } catch {
      setMensagem('Não foi possível obter a localização.');
    } finally {
      setCarregando(false);
    }
  }

  // Registra o lugar visitado
  function registrarLugar() {
    if (!localizacao || !nome.trim()) {
      setMensagem('Obtenha a localização e informe o nome.');
      return;
    }

    salvar({
      id: Date.now().toString(),
      nome: nome.trim(),
      latitude: localizacao.latitude,
      longitude: localizacao.longitude,
      data: new Date().toLocaleDateString('pt-BR')
    });

    setNome('');
    setLocalizacao(null);
    setMensagem('');

    navigation.navigate('Histórico');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Onde estou?</Text>

      <Button
        title="Buscar localização"
        onPress={buscarLocalizacao}
        disabled={carregando}
      />

      <Text>{mensagem}</Text>

      {localizacao && (
        <View style={styles.card}>
          <Text>
            Latitude: {localizacao.latitude.toFixed(6)}
          </Text>

          <Text>
            Longitude: {localizacao.longitude.toFixed(6)}
          </Text>
        </View>
      )}

      <TextInput
        style={styles.input}
        placeholder="Nome do lugar"
        value={nome}
        onChangeText={setNome}
      />

      <Button
        title="Registrar lugar"
        onPress={registrarLugar}
        disabled={carregando}
      />
    </View>
  );
}

// TELA 3 - Histórico de lugares visitados
function Historico({ lugares, excluir }) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meus lugares</Text>

      <Text>Total de registros: {lugares.length}</Text>

      <FlatList
        data={lugares}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text>Nenhum lugar registrado.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text>Data: {item.data}</Text>
            <Text>Latitude: {item.latitude.toFixed(6)}</Text>
            <Text>Longitude: {item.longitude.toFixed(6)}</Text>

            <Button
              title="Excluir"
              color="#B91C1C"
              onPress={() => excluir(item.id)}
            />
          </View>
        )}
      />
    </View>
  );
}

// Componente principal e navegação
export default function App() {
  const [lugares, setLugares] = useState([]);

  function salvarLugar(lugar) {
    setLugares((lista) => [...lista, lugar]);
  }

  function excluirLugar(id) {
    setLugares((lista) =>
      lista.filter((lugar) => lugar.id !== id)
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Início">

        <Stack.Screen
          name="Início"
          component={Inicio}
        />

        <Stack.Screen name="Localização">
          {(props) => (
            <Localizacao {...props} salvar={salvarLugar} />
          )}
        </Stack.Screen>

        <Stack.Screen name="Histórico">
          {() => (
            <Historico
              lugares={lugares}
              excluir={excluirLugar}
            />
          )}
        </Stack.Screen>

      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Estilização das telas
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
    backgroundColor: '#F0F6FF'
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1769AA',
    textAlign: 'center'
  },
  descricao: {
    fontSize: 16,
    textAlign: 'center',
    color: '#475569'
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 12
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    gap: 8
  },
  nome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1769AA'
  }
});