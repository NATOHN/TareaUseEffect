import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  const agregarLog = (mensaje: string) => {
    setLogs((prev) => [...prev, mensaje]);
  };

  // useEffect sin dependencias: aqui no le paso el segundo argumento,
  // asi que se ejecuta cada vez que el componente se vuelve a renderizar,
  // sin importar cual estado cambio. Lo dejo solo con console.log porque
  // si aqui adentro actualizo un estado (como logs), cada actualizacion
  // provoca otro render, que vuelve a disparar este mismo efecto, y eso
  // termina en un loop infinito (React tira "Maximum update depth exceeded").
  useEffect(() => {
    console.log('Componente renderizado');
  });

  // useEffect con [contador]: este solo corre cuando contador cambia
  // (y una vez al montar tambien). Como no depende de "logs", puedo
  // actualizar el log aqui sin problema, no entra en loop.
  // Si el arreglo fuera [] vacio, esto correria una sola vez al inicio
  // y ya no se volveria a ejecutar nunca mas.
  useEffect(() => {
    console.log('El contador cambio a:', contador);
    agregarLog(`useEffect con [contador]: ${contador}`);
  }, [contador]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Demostracion useEffect</Text>

      <Text style={styles.counterLabel}>Contador:</Text>
      <Text style={styles.counterValue}>{contador}</Text>

      <TouchableOpacity style={styles.button} onPress={() => setContador(contador + 1)}>
        <Text style={styles.buttonText}>Incrementar</Text>
      </TouchableOpacity>

      <Text style={styles.logsTitle}>Registro (revisa tambien la consola):</Text>
      <ScrollView style={styles.logsBox}>
        {logs.map((log, index) => (
          <Text key={index} style={styles.logText}>
            {index + 1}. {log}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#5f0650',
  },
  counterLabel: {
    fontSize: 16,
    color: '#555',
  },
  counterValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#5f0650',
    marginVertical: 8,
  },
  button: {
    backgroundColor: '#5f0650',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginVertical: 16,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  logsTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  logsBox: {
    flex: 1,
    width: '100%',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    padding: 12,
  },
  logText: {
    fontSize: 13,
    color: '#333',
    marginBottom: 4,
  },
});