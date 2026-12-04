import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agenda</Text>
      <Text>Nombre: Tu nombre</Text>

      <Button
        title="Clases"
        onPress={() => Alert.alert('Clases', 'Aquí puedes consultar tus clases')}
      />

      <Button
        title="Actividades"
        onPress={() => Alert.alert('Actividades', 'Aquí están tus actividades pendientes')}
      />

      <Button
        title="Recordatorios"
        onPress={() => Alert.alert('Recordatorios', 'No olvides tus tareas y deberes')}
      />
    </View>
  );
}